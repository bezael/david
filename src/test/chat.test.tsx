import { ChatClient } from '@/app/chat/[bookId]/ChatClient';
import { mockBooks } from '@/lib/mock-data';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Mock the chat store
const mockChatStore = {
  getMessages: vi.fn(() => []),
  addMessage: vi.fn(),
  setLoading: vi.fn(),
  isLoading: vi.fn(() => false),
  setMessages: vi.fn(),
  clearChat: vi.fn(),
  clearAllChats: vi.fn(),
};

vi.mock('@/store/chat.store', () => ({
  useChatStore: () => mockChatStore,
}));

// Mock the LLM
vi.mock('@/lib/ai/llm', () => ({
  getLLM: () => ({
    chatAsAuthor: vi.fn().mockResolvedValue({
      id: 'test-author-message',
      role: 'author',
      content: 'This is a test response from the author.',
      createdAt: new Date().toISOString(),
    }),
  }),
}));

describe('ChatClient', () => {
  const book = mockBooks[0]; // Atomic Habits

  beforeEach(() => {
    vi.clearAllMocks();
    mockChatStore.getMessages.mockReturnValue([]);
    mockChatStore.isLoading.mockReturnValue(false);
  });

  it('renders welcome message on initial load', () => {
    render(<ChatClient book={book} />);
    
    expect(screen.getByText('Chat with James Clear')).toBeInTheDocument();
    expect(screen.getByText('About "Atomic Habits"')).toBeInTheDocument();
  });

  it('allows user to send a message', async () => {
    const user = userEvent.setup();
    render(<ChatClient book={book} />);
    
    const input = screen.getByPlaceholderText('Ask a question about this book...');
    const sendButton = screen.getByRole('button', { name: '' }); // Send button has no accessible name
    
    await user.type(input, 'What are the main concepts?');
    await user.click(sendButton);
    
    expect(mockChatStore.addMessage).toHaveBeenCalledWith(
      book.id,
      expect.objectContaining({
        role: 'user',
        content: 'What are the main concepts?',
      })
    );
  });

  it('shows quick start chips', () => {
    render(<ChatClient book={book} />);
    
    expect(screen.getByText('Key idea?')).toBeInTheDocument();
    expect(screen.getByText('First step today')).toBeInTheDocument();
    expect(screen.getByText('Common mistake?')).toBeInTheDocument();
    expect(screen.getByText('Recommended routine?')).toBeInTheDocument();
  });

  it('handles quick start chip clicks', async () => {
    const user = userEvent.setup();
    render(<ChatClient book={book} />);
    
    const chip = screen.getByText('Key idea?');
    await user.click(chip);
    
    expect(mockChatStore.addMessage).toHaveBeenCalledWith(
      book.id,
      expect.objectContaining({
        role: 'user',
        content: 'Key idea?',
      })
    );
  });

  it('shows loading state when sending message', () => {
    mockChatStore.isLoading.mockReturnValue(true);
    render(<ChatClient book={book} />);
    
    expect(screen.getByText('AI-powered')).toBeInTheDocument();
  });
});
