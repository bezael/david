'use client';

import { ChatContainer } from '@/components/Chat/ChatContainer';
import { Book, ChatMessage } from '@/lib/types';
import { useEffect, useState } from 'react';

interface ChatClientProps {
  book: Book;
}

export function ChatClient({ book }: ChatClientProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Add welcome message
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      role: 'author',
      content: `Hello! I'm ${book.author}, and I'm here to discuss "${book.title}" with you. I can help you understand the key concepts, provide practical applications, and answer any questions you might have about the book. What would you like to know?`,
      createdAt: new Date().toISOString(),
    };

    setMessages([welcomeMessage]);
  }, [book]);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a great question! In my book, I emphasize the importance of this concept because...",
        "I'm glad you asked about that. This is one of the most frequently misunderstood aspects of the topic. Let me explain...",
        "Excellent point! This relates to what I discuss in chapter 3, where I talk about...",
        "I appreciate you bringing this up. This is something I've learned through my own experience, and here's what I've found...",
        "That's a common concern, and I address this in the book by suggesting...",
        "This is exactly the kind of practical application I had in mind when writing this book. Here's how you can...",
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const authorMessage: ChatMessage = {
        id: `author-${Date.now()}`,
        role: 'author',
        content: `${randomResponse}\n\nBased on the principles in "${book.title}", I'd recommend focusing on the practical applications. Would you like me to elaborate on any specific aspect?`,
        createdAt: new Date().toISOString(),
      };

      setMessages(prev => [...prev, authorMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <ChatContainer
      messages={messages}
      onSendMessage={handleSendMessage}
      isLoading={isLoading}
      bookTitle={book.title}
      authorName={book.author}
    />
  );
}
