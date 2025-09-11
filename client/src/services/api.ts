// API Service Layer

import { 
  ConversationSummaryDTO, 
  ConversationDetailDTO, 
  ChatRequestDTO,
  ChatStreamResponse,
  ApiError 
} from '@/types/api';

const API_BASE_URL = 'http://localhost:8080/api';

export class ApiService {
  // Fetch all conversations
  static async getConversations(): Promise<ConversationSummaryDTO[]> {
    const response = await fetch(`${API_BASE_URL}/conversations`);
    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new Error(error.message || 'Failed to fetch conversations');
    }
    return response.json();
  }

  // Fetch a single conversation with full history
  static async getConversation(id: number): Promise<ConversationDetailDTO> {
    const response = await fetch(`${API_BASE_URL}/conversations/${id}`);
    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new Error(error.message || 'Failed to fetch conversation');
    }
    return response.json();
  }

  // Delete a conversation
  static async deleteConversation(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/conversations/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new Error(error.message || 'Failed to delete conversation');
    }
  }

  // Stream chat with SSE - returns both content and conversationId
  static async streamChat(
    request: ChatRequestDTO,
    onChunk: (chunk: string) => void,
    abortSignal: AbortSignal
  ): Promise<{ content: string; conversationId: number }> {
    const response = await fetch(`${API_BASE_URL}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
      },
      body: JSON.stringify(request),
      signal: abortSignal,
    });

    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(errorData.message || 'An unknown error occurred.');
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Failed to get stream reader.');
    }

    const decoder = new TextDecoder();
    let fullMessage = '';
    let conversationId: number | null = null;
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      // Decode the chunk and add to buffer
      buffer += decoder.decode(value, { stream: true });
      
      // Process complete JSON objects from the buffer
      let braceCount = 0;
      let jsonStart = -1;
      
      for (let i = 0; i < buffer.length; i++) {
        if (buffer[i] === '{') {
          if (braceCount === 0) jsonStart = i;
          braceCount++;
        } else if (buffer[i] === '}') {
          braceCount--;
          if (braceCount === 0 && jsonStart !== -1) {
            // We have a complete JSON object
            const jsonStr = buffer.slice(jsonStart, i + 1);
            try {
              const streamResponse: ChatStreamResponse = JSON.parse(jsonStr);
              
              if (streamResponse.type === 'metadata' && streamResponse.conversationId) {
                conversationId = streamResponse.conversationId;
              } else if (streamResponse.type === 'content' && streamResponse.content) {
                fullMessage += streamResponse.content;
                onChunk(streamResponse.content);
              }
            } catch (e) {
              console.warn('Failed to parse JSON chunk:', jsonStr, e);
            }
            
            // Remove the processed JSON from buffer
            buffer = buffer.slice(i + 1);
            i = -1; // Reset loop since we modified buffer
            jsonStart = -1;
          }
        }
      }
    }

    if (!conversationId) {
      throw new Error('No conversation ID received from stream');
    }

    return { content: fullMessage, conversationId };
  }
}