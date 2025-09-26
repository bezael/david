'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';

interface ChatComposerProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  bookTitle: string;
  authorName: string;
}

const QUICK_START_CHIPS = [
  'Key idea?',
  'First step today',
  'Common mistake?',
  'Recommended routine?'
];

export function ChatComposer({ onSendMessage, isLoading, bookTitle, authorName }: ChatComposerProps) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleQuickStart = (chip: string) => {
    if (!isLoading) {
      onSendMessage(chip);
    }
  };

  return (
    <div className="border-t p-4">
      {/* Quick Start Chips */}
      <div className="mb-4">
        <p className="text-xs text-muted-foreground mb-2">Quick start:</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_START_CHIPS.map((chip) => (
            <Button
              key={chip}
              variant="outline"
              size="sm"
              onClick={() => handleQuickStart(chip)}
              disabled={isLoading}
              className="text-xs h-7"
            >
              {chip}
            </Button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask a question about this book..."
          disabled={isLoading}
          className="flex-1"
        />
        <Button 
          type="submit" 
          size="icon" 
          disabled={!inputValue.trim() || isLoading}
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
      
      {/* Disclaimer */}
      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="h-3 w-3" />
        <span>
          AI-generated content. Educational use only. Responses are generated based on the book's content and author's style.
        </span>
      </div>
    </div>
  );
}
