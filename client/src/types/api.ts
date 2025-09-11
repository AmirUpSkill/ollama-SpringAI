// API Data Types for Ollama Chatbot

export type MessageRole = 'USER' | 'ASSISTANT';

export interface MessageDTO {
  id: number;
  role: MessageRole;
  content: string;
  createdAt: string; // ISO 8601 Date string
}

export interface ConversationSummaryDTO {
  id: number;
  title: string;
  createdAt: string; // ISO 8601 Date string
}

export interface ConversationDetailDTO {
  id: number;
  title: string;
  createdAt: string; // ISO 8601 Date string
  messages: MessageDTO[];
}

// For sending a new chat prompt
export interface ChatRequestDTO {
  prompt: string;
  conversationId?: number | null; // Use null or omit to start a new conversation
}

// Response from sync chat endpoint
export interface ChatResponseDTO {
  conversationId: number;
  content: string;
}

// Response chunks from streaming chat endpoint
export interface ChatStreamResponse {
  type: 'metadata' | 'content';
  conversationId?: number; // Only present for metadata type
  content?: string; // Only present for content type
}

// Standard error response from the API
export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}