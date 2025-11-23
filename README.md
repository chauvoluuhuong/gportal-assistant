# GPortal Assistant

A chat assistant application that helps users understand GPortal business information using LangGraph, LangChain, and Next.js.

## Project Structure

```
gportal-assistant/
├── backend/          # TypeScript backend with LangGraph & LangChain
│   ├── src/
│   │   ├── agent/    # LangGraph agent implementation
│   │   ├── routes/   # Express API routes
│   │   ├── utils/    # Vector store and document loader
│   │   └── index.ts  # Express server
│   └── knowledgeBase/ # Knowledge base content
└── frontend/         # Next.js frontend
    ├── app/          # Next.js app directory
    └── components/   # React components
```

## Prerequisites

- Node.js 18+ and npm
- OpenAI API key

## Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend will:
- Load the knowledge base from `knowledgeBase/README.md`
- Create a vector store using FAISS
- Start the Express server on http://localhost:3001

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at http://localhost:3000

## Features

- **RAG (Retrieval Augmented Generation)**: Uses vector embeddings to retrieve relevant context from the knowledge base
- **LangGraph Agent**: Implements a conversational agent using LangGraph for structured workflows
- **Chat Interface**: Modern, responsive chat UI built with Next.js and Tailwind CSS
- **Conversation Management**: Maintains conversation history for context-aware responses

## API Endpoints

### POST /api/chat

Send a chat message and receive a response.

**Request:**
```json
{
  "message": "What is GPortal?",
  "conversationId": "optional_conversation_id"
}
```

**Response:**
```json
{
  "response": "GPortal is a no/low-code platform...",
  "conversationId": "conv_1234567890"
}
```

## Technologies Used

### Backend
- **LangGraph**: For building stateful, multi-actor applications with LLMs
- **LangChain**: For LLM orchestration and tooling
- **OpenAI**: For embeddings and chat completions
- **FAISS**: For vector similarity search
- **Express**: Web framework
- **TypeScript**: Type safety

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling

## Development

### Backend Development
- The vector store is created automatically on first run
- The knowledge base is loaded from `backend/knowledgeBase/README.md`
- Vector store is cached in `backend/vectorstore/` directory

### Frontend Development
- Uses Next.js App Router
- Chat component is in `components/ChatInterface.tsx`
- API calls are made to `http://localhost:3001/api/chat`

## Notes

- The vector store is created on first run and cached for subsequent runs
- Conversation history is stored in-memory (consider using a database for production)
- Make sure the backend is running before starting the frontend

