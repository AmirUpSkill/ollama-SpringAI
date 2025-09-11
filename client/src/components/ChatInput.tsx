import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Square } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onStopGeneration: () => void;
  isGenerating: boolean;
  disabled?: boolean;
  centered?: boolean;
}

export function ChatInput({ 
  onSendMessage, 
  onStopGeneration, 
  isGenerating,
  disabled,
  centered = false
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    if (message.trim() && !isGenerating && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [message]);

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("py-4", centered && "max-w-2xl mx-auto")}
    >
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Anything..."
          disabled={disabled || isGenerating}
          className={cn(
            "min-h-[52px] max-h-[200px] resize-none pr-14 py-3.5 pl-4",
            "rounded-2xl bg-muted/50 border-border shadow-md overflow-hidden",
            "focus:bg-background transition-colors text-base",
            "placeholder:text-muted-foreground/60 scrollbar-none",
            centered && "min-h-[60px] py-4 text-lg shadow-lg hover:shadow-xl transition-shadow"
          )}
          rows={1}
        />
        
        {/* Action Button */}
        <div className={cn("absolute right-2", centered ? "bottom-3" : "bottom-2")}>
          {isGenerating ? (
            <Button
              type="button"
              onClick={onStopGeneration}
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-lg hover:bg-destructive/10 text-destructive"
            >
              <Square className="h-4 w-4 fill-current" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              disabled={!message.trim() || disabled}
              className={cn(
                "h-8 w-8 rounded-lg transition-all",
                message.trim() 
                  ? "hover:bg-primary/10 text-primary" 
                  : "text-muted-foreground opacity-30"
              )}
            >
              <Send className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      
      {!centered && (
        <p className="mt-2 text-xs text-muted-foreground text-center">
          Press <kbd className="px-1 py-0.5 text-[10px] bg-muted rounded">Enter</kbd> to send • <kbd className="px-1 py-0.5 text-[10px] bg-muted rounded">Shift+Enter</kbd> for new line
        </p>
      )}
    </form>
  );
}