import { FaissStore } from '@langchain/community/vectorstores/faiss';
import { OpenAIEmbeddings } from '@langchain/openai';
import { Document } from '@langchain/core/documents';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { loadKnowledgeBase } from './documentLoader';

let vectorStore: FaissStore | null = null;

/**
 * Initialize or load the vector store
 */
export async function getVectorStore(): Promise<FaissStore> {
  if (vectorStore) {
    return vectorStore;
  }

  const embeddings = new OpenAIEmbeddings({
    openAIApiKey: process.env.OPENAI_API_KEY,
  });

  const storePath = join(__dirname, '../../vectorstore');

  try {
    // Try to load existing vector store
    if (existsSync(storePath)) {
      console.log('Loading existing vector store...');
      vectorStore = await FaissStore.load(storePath, embeddings);
      console.log('Vector store loaded successfully');
    } else {
      // Create new vector store from knowledge base
      console.log('Creating new vector store from knowledge base...');
      const documents = loadKnowledgeBase();
      
      if (!existsSync(storePath)) {
        mkdirSync(storePath, { recursive: true });
      }

      vectorStore = await FaissStore.fromDocuments(documents, embeddings);
      await vectorStore.save(storePath);
      console.log(`Vector store created with ${documents.length} documents`);
    }
  } catch (error) {
    console.error('Error initializing vector store:', error);
    throw error;
  }

  return vectorStore;
}

/**
 * Search for similar documents in the knowledge base
 */
export async function searchKnowledgeBase(
  query: string,
  k: number = 4
): Promise<Document[]> {
  const store = await getVectorStore();
  const results = await store.similaritySearch(query, k);
  return results;
}

