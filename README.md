📄 RAG PDF AI Assistant

This project is a Retrieval-Augmented Generation (RAG) system that allows users to upload PDF files and interact with them using AI.

The system answers questions based on the uploaded PDFs and shows highlighted text sources where the answer was retrieved from.

🚀 Features
📤 Upload PDF files
🤖 Ask AI questions about the PDF content
🔍 Get accurate answers based on document context
✨ Highlight the exact text source of each answer
⚡ Real-time responses
🧠 RAG architecture (Retrieval + Generation)
🧱 Tech Stack
Frontend:
React
HTML
CSS
JavaScript
Backend:
Node.js
Express
Database & Storage:
PostgreSQL
Redis
AI / Search:
Pinecone (Vector Database)
PDF Parser
File Handling:
Multer
Infrastructure:
NGINX
🏗️ Architecture
User uploads PDF
PDF is parsed and split into chunks
Embeddings are stored in Pinecone
User asks a question
System retrieves relevant chunks
AI generates answer based on context
Frontend highlights source text

cd rag-back
npm install
npm run dev

cd rag
npm install
npm start

🐳 Run with Docker
docker compose up --build