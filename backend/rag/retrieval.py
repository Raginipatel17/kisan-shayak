
import json
import numpy as np
from pathlib import Path

from rag.embeddings import generate_question_embedding

BACKEND_DIR = Path(__file__).resolve().parent.parent
INDEX_DIR = BACKEND_DIR / "database" / "vector_store"


def search_chunks(question, top_k=3):
    embeddings_path = INDEX_DIR / "embeddings.npy"
    chunks_path = INDEX_DIR / "chunks.json"

    if not embeddings_path.exists() or not chunks_path.exists():
        return []

    embeddings = np.load(embeddings_path)

    with open(chunks_path, "r", encoding="utf-8") as file:
        chunks = json.load(file)

    question_embedding = generate_question_embedding(question)

    # Calculate similarity between question and document chunks
    scores = np.dot(embeddings, question_embedding)

    ranked_indices = np.argsort(scores)[::-1][:top_k]

    results = []

    for index in ranked_indices:
        if scores[index] > 0.25:
            results.append({
                "page": chunks[index]["page"],
                "text": chunks[index]["text"],
                "score": float(scores[index])
            })

    return results
