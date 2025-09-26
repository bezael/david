'use client';

import { MessageItem } from '@/components/Chat/MessageItem';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from '@/lib/types';
import { Bot } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ChatHistoryProps {
  messages: ChatMessage[];
  isLoading: boolean;
  bookTitle: string;
  authorName: string;
}

export function ChatHistory({ messages, isLoading, bookTitle, authorName }: ChatHistoryProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isLoading]);

  return (
    <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <div className="p-4 bg-muted/50 rounded-2xl max-w-md mx-auto">
              <Bot className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
              <h4 className="font-medium mb-2">Start a conversation</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Ask {authorName} anything about "{bookTitle}" or get personalized insights about the book's concepts.
              </p>
              <div className="text-xs text-muted-foreground">
                <p className="mb-2">Try asking:</p>
                <ul className="space-y-1 text-left">
                  <li>• "What are the main concepts in this book?"</li>
                  <li>• "How can I apply these ideas in my daily life?"</li>
                  <li>• "What's the most important takeaway?"</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))
        )}
        
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="h-8 w-8 bg-muted rounded-full flex items-center justify-center">
              <Bot className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="bg-muted rounded-2xl px-4 py-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.1s]" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.2s]" />
              </div>
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
