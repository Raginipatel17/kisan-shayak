
import sys
import json
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BACKEND_DIR))

from rag.chunking import load_document_pages, create_chunks
from rag.indexing import create_index
from rag.retrieval import search_chunks
from rag.answer_generator import generate_answer

PROCESSED_DIR = BACKEND_DIR / "processed"
INDEX_DIR = BACKEND_DIR / "database" / "vector_store"


def answer_question(question):
    embeddings_file = INDEX_DIR / "embeddings.npy"
    chunks_file = INDEX_DIR / "chunks.json"

    # Create the index if it does not exist
    if not embeddings_file.exists() or not chunks_file.exists():
        pages = load_document_pages(PROCESSED_DIR)
        chunks = create_chunks(pages)
        create_index(chunks)

    # Search using semantic retrieval
    results = search_chunks(question)

    return generate_answer(results, question)


if __name__ == "__main__":
    try:
        question = " ".join(sys.argv[1:]).strip()
        result = answer_question(question)

        print(json.dumps(result, ensure_ascii=False))

    except Exception as error:
        print(json.dumps({
            "answer": "An error occurred while searching the documents.",
            "citations": [],
            "error": str(error)
        }, ensure_ascii=False))
        sys.exit(1)
