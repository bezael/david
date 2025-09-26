'use client';

import { getLLM } from '@/lib/ai/llm';
import { Book, ChatMessage } from '@/lib/types';
import { useChatStore } from '@/store/chat.store';
import { Bot, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { ChatComposer } from './ChatComposer';
import { ChatHistory } from './ChatHistory';

interface ChatClientProps {
  book: Book;
}

export function ChatClient({ book }: ChatClientProps) {
  const { 
    getMessages, 
    addMessage, 
    setLoading, 
    isLoading 
  } = useChatStore();

  const messages = getMessages(book.id);
  const loading = isLoading(book.id);

  useEffect(() => {
    // Add welcome message if no messages exist
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        role: 'author',
        content: `Hello! I'm ${book.author}, and I'm here to discuss "${book.title}" with you. I can help you understand the key concepts, provide practical applications, and answer any questions you might have about the book. What would you like to know?`,
        createdAt: new Date().toISOString(),
      };

      addMessage(book.id, welcomeMessage);
    }
  }, [book.id, book.author, book.title, messages.length, addMessage]);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };

    addMessage(book.id, userMessage);
    setLoading(book.id, true);

    try {
      // Get AI response
      const llm = getLLM();
      const authorMessage = await llm.chatAsAuthor(book, [...messages, userMessage]);
      
      addMessage(book.id, authorMessage);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Add error message
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'author',
        content: "I apologize, but I'm having trouble responding right now. Please try again in a moment.",
        createdAt: new Date().toISOString(),
      };
      
      addMessage(book.id, errorMessage);
    } finally {
      setLoading(book.id, false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="border-b p-4 bg-muted/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-full">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Chat with {book.author}</h3>
            <p className="text-sm text-muted-foreground">About "{book.title}"</p>
          </div>
          <div className="ml-auto">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3" />
              AI-powered
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <ChatHistory 
        messages={messages}
        isLoading={loading}
        bookTitle={book.title}
        authorName={book.author}
      />

      {/* Input Area */}
      <ChatComposer
        onSendMessage={handleSendMessage}
        isLoading={loading}
        bookTitle={book.title}
        authorName={book.author}
      />
    </div>
  );
}
