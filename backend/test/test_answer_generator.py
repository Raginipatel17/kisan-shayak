
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from rag.chunking import load_document_pages, create_chunks
from rag.retrieval import search_chunks
from rag.answer_generator import generate_answer

pages = load_document_pages("../processed")
chunks = create_chunks(pages)

question = "What is the subsidy percentage for crop residue management machines?"

results = search_chunks(question, chunks)

response = generate_answer(results)

print("Question:", question)
print("\nAnswer:", response["answer"])
print("\nCitations:")

for citation in response["citations"]:
    print("Page:", citation["page"])
