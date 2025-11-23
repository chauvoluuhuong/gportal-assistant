import { StateGraph, END, START } from "@langchain/langgraph";
import { ChatOpenAI } from "@langchain/openai";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import { HumanMessage, AIMessage, BaseMessage } from "@langchain/core/messages";
import { searchKnowledgeBase } from "../utils/vectorStore";

interface AgentState {
  messages: BaseMessage[];
  context?: string;
}

/**
 * Retrieves relevant context from the knowledge base
 */
async function retrieveContext(
  state: AgentState
): Promise<Partial<AgentState>> {
  const lastMessage = state.messages[state.messages.length - 1];

  if (lastMessage instanceof HumanMessage) {
    const query = lastMessage.content as string;
    const relevantDocs = await searchKnowledgeBase(query, 3);

    const context = relevantDocs
      .map((doc) => doc.pageContent)
      .join("\n\n---\n\n");

    return { context };
  }
  return {};
}

/**
 * Generates a response using the LLM with retrieved context
 */
async function generateResponse(
  state: AgentState
): Promise<Partial<AgentState>> {
  const llm = new ChatOpenAI({
    modelName: "gpt-5",
    // temperature: 0.7,
    openAIApiKey: process.env.OPENAI_API_KEY,
  });

  const systemPrompt = `You are a helpful assistant for GPortal, a no/low-code platform for building management software.

Your role is to help users understand GPortal's features, capabilities, and how to use the platform.

Use the following context from the knowledge base to answer questions accurately. If the context doesn't contain relevant information, you can use your general knowledge, but always prioritize the provided context.

Context:
{context}

Be friendly, clear, and concise in your responses. If asked about something not in the knowledge base, politely let the user know and offer to help with what you do know about GPortal.`;

  const prompt = ChatPromptTemplate.fromMessages([
    ["system", systemPrompt],
    new MessagesPlaceholder("messages"),
  ]);

  const chain = prompt.pipe(llm);

  const response = await chain.invoke({
    messages: state.messages,
    context: state.context || "No specific context available.",
  });

  return {
    messages: [response],
  };
}

/**
 * Creates the LangGraph workflow
 */
export function createAgentGraph() {
  const workflow = new StateGraph<AgentState>({
    channels: {
      messages: {
        reducer: (x: BaseMessage[], y: BaseMessage[]) => {
          // Merge messages, avoiding duplicates
          const allMessages = [...x, ...y];
          return allMessages;
        },
        default: () => [],
      },
      context: {
        reducer: (x: string | undefined, y: string | undefined) => y || x,
        default: () => undefined,
      },
    },
  });

  workflow.addNode("retrieve", retrieveContext);
  workflow.addNode("generate", generateResponse);

  // Build the graph: START -> retrieve -> generate -> END
  // Type assertions needed due to strict LangGraph typing
  workflow.addEdge(START as any, "retrieve" as any);
  workflow.addEdge("retrieve" as any, "generate" as any);
  workflow.addEdge("generate" as any, END as any);

  return workflow.compile();
}
