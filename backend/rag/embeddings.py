
from sentence_transformers import SentenceTransformer

# Load the embedding model
model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")


def generate_embeddings(texts):
    """
    Convert a list of texts into numerical vectors.
    Supports multiple Indian languages.
    """
    embeddings = model.encode(
        texts,
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    return embeddings


def generate_question_embedding(question):
    """
    Convert a farmer's question into a numerical vector.
    """
    return generate_embeddings([question])[0]
