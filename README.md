# Kisan Sahayak 🌾

**An AI-powered assistant for understanding government agriculture documents.**

Kisan Sahayak helps farmers find relevant information in government documents without having to read lengthy notices and guidelines.

## Problem

Government agriculture documents often contain important information about subsidies, eligibility, application deadlines, and schemes. Finding the correct information can be difficult for farmers.

## Solution

Kisan Sahayak uses **BharatGen's Patram 1.5** to read government documents and a Retrieval-Augmented Generation (RAG) pipeline to retrieve relevant information and provide answers with page references.

## How It Works

1. Upload a government PDF through the application.
2. Convert PDF pages into images.
3. Use Patram 1.5 in Google Colab to read the pages and generate Markdown.
4. Place the generated Markdown files in `backend/processed/`.
5. Split the document content into chunks while preserving page information.
6. Generate multilingual embeddings using `paraphrase-multilingual-MiniLM-L12-v2`.
7. Retrieve relevant chunks for a user's question.
8. Return an answer with its source page, or respond that the information was not found.

**Note:** Patram 1.5 document reading is currently performed separately in Google Colab. It is not yet automatically integrated into the backend upload process.

## Technologies Used

- React and Vite
- Node.js and Express
- Python
- BharatGen Patram 1.5
- PyMuPDF
- Sentence Transformers
- NumPy

## Project Structure

```text
kisan-sahayak/
├── backend/
│   ├── document_processing/
│   ├── processed/
│   ├── rag/
│   ├── test/
│   ├── routes/
│   ├── chat.py
│   └── index.js
├── frontend/
│   └── src/
└── README.md
```

## Current Demo

The current prototype uses a two-page Haryana agriculture department document about crop residue management machines under the RKVY scheme for 2026–27.

Example questions:
- What is the subsidy percentage for crop residue management machines?
- What is the scheme year mentioned in the document?
- What is the last date for farmers to submit applications?

The system also returns "Not found in the available documents" for questions outside the available information.

## Current Limitations

- Patram 1.5 inference currently requires a separate Google Colab workflow.
- The current demo uses one government document.
- Answer extraction supports a limited set of question patterns.
- Broader benchmark evaluation and comparison with other document-reading approaches remain future work.

## Future Improvements

- Integrate Patram 1.5 inference directly into the backend.
- Support multiple government documents.
- Improve answer generation for different question types.
- Expand evaluation using more documents and questions.

## License

This project is developed as part of the BharatGen × HackerEarth Patram 1.5 Hackathon.