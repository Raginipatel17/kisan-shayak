
import json
import numpy as np
from pathlib import Path
from rag.embeddings import generate_embeddings

BACKEND_DIR = Path(__file__).resolve().parent.parent
INDEX_DIR = BACKEND_DIR / "database" / "vector_store"

def create_index(chunks):
    INDEX_DIR.mkdir(parents=True, exist_ok=True)

    texts = [chunk["text"] for chunk in chunks]

    embeddings = generate_embeddings(texts)

    np.save(INDEX_DIR / "embeddings.npy", embeddings)

    with open(INDEX_DIR / "chunks.json", "w", encoding="utf-8") as file:
        json.dump(chunks, file, ensure_ascii=False, indent=2)

    return len(chunks)
