import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatRoutes from './routes/chat';
import { getVectorStore } from './utils/vectorStore';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'GPortal Assistant API is running' });
});

// Routes
app.use('/api', chatRoutes);

// Initialize vector store on startup
async function initialize() {
  try {
    console.log('Initializing vector store...');
    await getVectorStore();
    console.log('Vector store initialized successfully');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📚 Knowledge base ready`);
    });
  } catch (error) {
    console.error('Failed to initialize:', error);
    process.exit(1);
  }
}

initialize();

