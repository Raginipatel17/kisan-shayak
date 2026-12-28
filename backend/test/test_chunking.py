import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from rag.chunking import load_document_pages, create_chunks

pages = load_document_pages("../processed")

chunks = create_chunks(pages)

print("Total pages loaded:", len(pages))
print("Total chunks created:", len(chunks))

for i, chunk in enumerate(chunks, start=1):
    print(f"\nChunk {i} | Page {chunk['page']}")
    print(chunk["text"][:200])