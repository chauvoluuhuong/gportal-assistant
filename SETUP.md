# Quick Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API key (get one from https://platform.openai.com/api-keys)

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
echo "PORT=3001" >> .env
echo "NODE_ENV=development" >> .env

# Replace 'your_openai_api_key_here' with your actual OpenAI API key

# Start the backend server
npm run dev
```

The backend will:
- Load the knowledge base from `knowledgeBase/README.md`
- Create a FAISS vector store (first run will take a few minutes)
- Start the Express API server on http://localhost:3001

### 2. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at http://localhost:3000

## Testing

1. Open http://localhost:3000 in your browser
2. Try asking questions like:
   - "What is GPortal?"
   - "How do I create an entity?"
   - "What field types are supported?"
   - "Tell me about workflows"

## Troubleshooting

### Backend Issues

- **Vector store creation fails**: Make sure you have an OpenAI API key set in `.env`
- **Port already in use**: Change the PORT in `.env` to a different port
- **Module not found**: Run `npm install` again in the backend directory

### Frontend Issues

- **Cannot connect to backend**: Make sure the backend is running on port 3001
- **CORS errors**: The backend has CORS enabled, but if you see errors, check the backend is running

### Common Issues

- **OpenAI API errors**: Check your API key is valid and you have credits
- **Vector store not found**: Delete the `backend/vectorstore` directory and restart the backend to recreate it

## Project Structure

```
gportal-assistant/
├── backend/
│   ├── src/
│   │   ├── agent/        # LangGraph agent
│   │   ├── routes/       # API routes
│   │   ├── utils/        # Vector store & document loader
│   │   └── index.ts      # Express server
│   ├── knowledgeBase/    # Knowledge base content
│   └── vectorstore/      # Generated vector store (created on first run)
└── frontend/
    ├── app/              # Next.js app directory
    └── components/       # React components
```

## Next Steps

- Customize the knowledge base by editing `backend/knowledgeBase/README.md`
- Adjust the RAG parameters in `backend/src/utils/vectorStore.ts`
- Modify the chat UI in `frontend/components/ChatInterface.tsx`

