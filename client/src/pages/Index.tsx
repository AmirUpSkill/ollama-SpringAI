import { useState, useEffect, useRef } from 'react';
import { ConversationSidebar } from '@/components/ConversationSidebar';
import { ChatPanel } from '@/components/ChatPanel';
import { ThemeProvider } from '@/hooks/useTheme';
import { ApiService } from '@/services/api';
import { useToast } from '@/hooks/use-toast';
import { PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  ConversationSummaryDTO,
  ConversationDetailDTO,
  MessageDTO,
  ChatRequestDTO,
} from '@/types/api';

function ChatApp() {
  const [conversations, setConversations] = useState<ConversationSummaryDTO[]>([]);
  const [activeConversation, setActiveConversation] = useState<ConversationDetailDTO | null>(null);
  const [messages, setMessages] = useState<MessageDTO[]>([]);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const { toast } = useToast();

  // Load conversations on mount
  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      const data = await ApiService.getConversations();
      setConversations(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load conversations",
        variant: "destructive",
      });
    }
  };

  const selectConversation = async (id: number) => {
    try {
      const conversation = await ApiService.getConversation(id);
      setActiveConversation(conversation);
      setMessages(conversation.messages);
      setStreamingMessage('');
      setSidebarOpen(false); // Close sidebar on mobile after selection
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load conversation",
        variant: "destructive",
      });
    }
  };

  const handleNewChat = () => {
    setActiveConversation(null);
    setMessages([]);
    setStreamingMessage('');
    setSidebarOpen(false);
  };

  const handleDeleteConversation = (id: number) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeConversation?.id === id) {
      handleNewChat();
    }
  };

  const handleSendMessage = async (content: string) => {
    if (isGenerating) return;

    // Add user message immediately
    const userMessage: MessageDTO = {
      id: Date.now(),
      role: 'USER',
      content,
      createdAt: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMessage]);

    // Prepare request
    const request: ChatRequestDTO = {
      prompt: content,
      conversationId: activeConversation?.id || null,
    };

    // Start streaming
    setIsGenerating(true);
    setStreamingMessage('');
    abortControllerRef.current = new AbortController();

    try {
      const { content: fullResponse, conversationId } = await ApiService.streamChat(
        request,
        (chunk) => {
          setStreamingMessage(prev => prev + chunk);
        },
        abortControllerRef.current.signal
      );

      // Add complete assistant message
      const assistantMessage: MessageDTO = {
        id: Date.now() + 1,
        role: 'ASSISTANT',
        content: fullResponse,
        createdAt: new Date().toISOString(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      setStreamingMessage('');

      // If this was a new conversation, set up the active conversation with the returned ID
      if (!activeConversation) {
        setActiveConversation({
          id: conversationId,
          title: "New Chat",
          createdAt: new Date().toISOString(),
          messages: [userMessage, assistantMessage],
        });
      }

      // Reload conversations to get the updated list
      await loadConversations();
    } catch (error: any) {
      if (error.name !== 'AbortError') {
        toast({
          title: "Error",
          description: error.message || "Failed to send message",
          variant: "destructive",
        });
      }
    } finally {
      setIsGenerating(false);
      abortControllerRef.current = null;
    }
  };

  const handleStopGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsGenerating(false);
      
      // Save the partial response as a message
      if (streamingMessage) {
        const assistantMessage: MessageDTO = {
          id: Date.now() + 1,
          role: 'ASSISTANT',
          content: streamingMessage,
          createdAt: new Date().toISOString(),
        };
        setMessages(prev => [...prev, assistantMessage]);
        setStreamingMessage('');
      }
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      {/* Main Chat Area */}
      <main className="h-full w-full">
        <ChatPanel
          conversation={activeConversation}
          messages={messages}
          streamingMessage={streamingMessage}
          isGenerating={isGenerating}
          onSendMessage={handleSendMessage}
          onStopGeneration={handleStopGeneration}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
      </main>

      {/* Toggle Button - Positioned to avoid overlap */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={cn(
          "fixed top-4 left-4 z-50 rounded-lg hover:bg-muted backdrop-blur-sm",
          "bg-background/80 border border-border shadow-md",
          "transition-all duration-200",
          sidebarOpen && "lg:hidden" // Hide on desktop when sidebar is open
        )}
      >
        <PanelLeft className="h-5 w-5" />
      </Button>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div className="relative">
            <ConversationSidebar
              conversations={conversations}
              activeConversationId={activeConversation?.id || null}
              onSelectConversation={selectConversation}
              onNewChat={handleNewChat}
              onDeleteConversation={handleDeleteConversation}
              isOpen={true}
              onToggle={() => setSidebarOpen(false)}
            />
          </div>
          {/* Background Overlay */}
          <div 
            className="flex-1 bg-black/20 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}
    </div>
  );
}

const Index = () => {
  return (
    <ThemeProvider>
      <ChatApp />
    </ThemeProvider>
  );
};

export default Index;