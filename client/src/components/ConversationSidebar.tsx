import { useEffect, useState } from 'react';
import { 
  MessageSquarePlus, 
  MoreVertical, 
  Trash2, 
  Moon, 
  Sun,
  Menu,
  X,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ScrollArea } from '@/components/ui/scroll-area';
import { ConversationSummaryDTO } from '@/types/api';
import { ApiService } from '@/services/api';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ConversationSidebarProps {
  conversations: ConversationSummaryDTO[];
  activeConversationId: number | null;
  onSelectConversation: (id: number) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: number) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function ConversationSidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  isOpen,
  onToggle,
}: ConversationSidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await ApiService.deleteConversation(deleteId);
        onDeleteConversation(deleteId);
        toast({
          title: "Conversation deleted",
          description: "The conversation has been permanently removed.",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete conversation. Please try again.",
          variant: "destructive",
        });
      }
      setDeleteId(null);
    }
  };

  return (
    <>
      {/* Sidebar */}
      <aside className="w-80 bg-background/95 backdrop-blur-md border-r border-border/50 h-full rounded-r-2xl shadow-xl">
        <div className="flex h-full flex-col p-4">
          {/* Header */}
          <div className="flex items-center justify-between p-4 mb-4 rounded-xl bg-gradient-primary/10 border border-primary/20">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
                <MessageSquare className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground text-lg">Spring AI</span>
            </div>
            
            {/* Hide Sidebar Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* New Chat Button */}
          <div className="mb-6">
            <Button
              onClick={onNewChat}
              className="w-full bg-gradient-primary hover:opacity-90 transition-all rounded-xl h-12 text-base font-medium shadow-lg hover:shadow-xl"
            >
              <MessageSquarePlus className="mr-2 h-5 w-5" />
              New Chat
            </Button>
          </div>

          {/* Conversations List */}
          <ScrollArea className="flex-1">
            <div className="space-y-2 pr-2">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all hover:bg-muted/50 cursor-pointer border",
                    activeConversationId === conv.id 
                      ? "bg-primary/10 border-primary/30 shadow-md" 
                      : "border-transparent hover:border-border/50"
                  )}
                  onClick={() => onSelectConversation(conv.id)}
                >
                  <div className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    activeConversationId === conv.id ? "bg-primary" : "bg-muted-foreground/40"
                  )} />
                  <span className="flex-1 truncate text-foreground font-medium">
                    {conv.title}
                  </span>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-muted"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="rounded-xl">
                      <DropdownMenuItem
                        className="text-destructive rounded-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteId(conv.id);
                        }}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="w-full justify-start text-foreground hover:bg-muted/50 rounded-xl h-11"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="mr-3 h-4 w-4" />
                  Dark Mode
                </>
              ) : (
                <>
                  <Sun className="mr-3 h-4 w-4" />
                  Light Mode
                </>
              )}
            </Button>
          </div>
        </div>
      </aside>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Conversation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this conversation? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}