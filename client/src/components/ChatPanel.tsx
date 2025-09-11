import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { WelcomeScreen } from './WelcomeScreen';
import { MessageDTO, ConversationDetailDTO } from '@/types/api';

interface ChatPanelProps {
  conversation: ConversationDetailDTO | null;
  messages: MessageDTO[];
  streamingMessage: string;
  isGenerating: boolean;
  onSendMessage: (message: string) => void;
  onStopGeneration: () => void;
  onToggleSidebar: () => void;
}

export function ChatPanel({
  conversation,
  messages,
  streamingMessage,
  isGenerating,
  onSendMessage,
  onStopGeneration,
  onToggleSidebar,
}: ChatPanelProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingMessage]);

  const allMessages = [...messages];
  
  // Add streaming message if present
  if (streamingMessage) {
    allMessages.push({
      id: -1,
      role: 'ASSISTANT',
      content: streamingMessage,
      createdAt: new Date().toISOString(),
    });
  }

  const isEmpty = allMessages.length === 0 && !conversation;
  const hasConversation = !isEmpty;

  return (
    <div className="flex flex-col h-full bg-gradient-subtle">
      {isEmpty ? (
        /* Welcome State - Centered Layout */
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl">
            {/* App Title */}
            <div className="text-center mb-12">
              <h1 className="text-6xl font-bold text-foreground tracking-tight mb-4">
                Spring AI
              </h1>
              <p className="text-muted-foreground text-lg">
                Ask Anything...
              </p>
            </div>

            {/* Centered Chat Input */}
            <div className="mb-8">
              <ChatInput
                onSendMessage={onSendMessage}
                onStopGeneration={onStopGeneration}
                isGenerating={isGenerating}
                centered={true}
              />
            </div>

            {/* Welcome Screen Examples */}
            <WelcomeScreen onExampleClick={onSendMessage} />
          </div>
        </div>
      ) : (
        /* Conversation State - Traditional Layout */
        <>
          {/* Messages Area */}
          <ScrollArea 
            ref={scrollAreaRef}
            className="flex-1 custom-scrollbar"
          >
            <div className="mx-auto max-w-3xl px-4">
              <div className="py-12 space-y-6">
                {allMessages.map((message, index) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    isStreaming={message.id === -1}
                  />
                ))}
                <div ref={bottomRef} className="h-32" />
              </div>
            </div>
          </ScrollArea>

          {/* Input Area - Bottom */}
          <div className="border-t border-border bg-background/80 backdrop-blur-sm">
            <div className="mx-auto max-w-3xl px-4">
              <ChatInput
                onSendMessage={onSendMessage}
                onStopGeneration={onStopGeneration}
                isGenerating={isGenerating}
                centered={false}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}