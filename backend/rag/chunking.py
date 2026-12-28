
from pathlib import Path
import re


def load_document_pages(processed_folder):
    processed_folder = Path(processed_folder)
    pages = []

    files = sorted(
        processed_folder.glob("page_*.md"),
        key=lambda path: int(
            re.search(r"page_(\d+)", path.name).group(1)
        )
    )

    for file_path in files:
        match = re.search(r"page_(\d+)", file_path.name)
        page_number = int(match.group(1))

        content = file_path.read_text(encoding="utf-8")

        pages.append({
            "page": page_number,
            "content": content
        })

    return pages


def create_chunks(pages, chunk_size=800, overlap=150):
    chunks = []

    for page in pages:
        lines = page["content"].splitlines()

        current_chunk = []
        current_length = 0
        in_table = False

        def save_chunk():
            nonlocal current_chunk, current_length

            if current_chunk:
                chunks.append({
                    "page": page["page"],
                    "text": "\n".join(current_chunk).strip()
                })

            current_chunk = []
            current_length = 0

        for line in lines:
            stripped = line.strip()

            if not stripped:
                continue

            is_table_row = stripped.startswith("|")
            is_heading = stripped.startswith("#")

            # Keep table rows together with their header
            if is_table_row:
                if not in_table:
                    if current_chunk:
                        save_chunk()

                    in_table = True

                current_chunk.append(stripped)
                current_length += len(stripped)

                continue

            # Finish a table before starting normal text
            if in_table:
                save_chunk()
                in_table = False

            # Keep headings with the following content
            if is_heading and current_chunk:
                save_chunk()

            if current_length + len(stripped) > chunk_size:
                previous_text = "\n".join(current_chunk)

                save_chunk()

                if overlap:
                    current_chunk = previous_text[-overlap:].splitlines()
                    current_length = sum(
                        len(item) for item in current_chunk
                    )

            current_chunk.append(stripped)
            current_length += len(stripped)

        save_chunk()

    return chunks
