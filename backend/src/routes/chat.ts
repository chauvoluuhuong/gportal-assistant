import { Router, Request, Response } from 'express';
import { HumanMessage, BaseMessage } from '@langchain/core/messages';
import { createAgentGraph } from '../agent/graph';

const router = Router();

interface ChatRequest {
  message: string;
  conversationId?: string;
}

interface ChatResponse {
  response: string;
  conversationId: string;
}

// In-memory conversation storage (in production, use a database)
const conversations = new Map<string, BaseMessage[]>();

router.post('/chat', async (req: Request, res: Response) => {
  try {
    const { message, conversationId }: ChatRequest = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required and must be a string' });
    }

    const agent = createAgentGraph();
    const id = conversationId || `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Get or initialize conversation history
    let conversationHistory: BaseMessage[] = conversations.get(id) || [];
    
    // Add user message to history
    const userMessage = new HumanMessage(message);
    conversationHistory.push(userMessage);

    // Invoke the agent with conversation history
    const result = await agent.invoke({
      messages: conversationHistory,
    });

    // Update conversation history with the response
    conversationHistory = result.messages;
    conversations.set(id, conversationHistory);

    // Extract the last AI message
    const lastMessage = conversationHistory[conversationHistory.length - 1];
    const responseText = typeof lastMessage.content === 'string' 
      ? lastMessage.content 
      : JSON.stringify(lastMessage.content);

    const response: ChatResponse = {
      response: responseText,
      conversationId: id,
    };

    res.json(response);
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to process chat message',
      details: error.message 
    });
  }
});

export default router;

