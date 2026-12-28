
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from rag.chunking import load_document_pages, create_chunks
from rag.retrieval import search_chunks

pages = load_document_pages("../processed")
chunks = create_chunks(pages)

question = "What is the subsidy percentage for crop residue management machines?"

results = search_chunks(question, chunks)

print("Question:", question)
print("\nSearch results:")

if not results:
    print("Not found")

for result in results:
    print(f"\nPage: {result['page']}")
    print(f"Score: {result['score']}")
    print(result["text"][:500])
