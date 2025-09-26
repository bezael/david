import { ChatMessage } from '@/lib/types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ChatState {
  // Chat messages organized by bookId
  chats: Record<string, ChatMessage[]>;
  
  // Loading states for each book
  loadingStates: Record<string, boolean>;
  
  // Actions
  addMessage: (bookId: string, message: ChatMessage) => void;
  setMessages: (bookId: string, messages: ChatMessage[]) => void;
  setLoading: (bookId: string, loading: boolean) => void;
  clearChat: (bookId: string) => void;
  clearAllChats: () => void;
  
  // Getters
  getMessages: (bookId: string) => ChatMessage[];
  isLoading: (bookId: string) => boolean;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      chats: {},
      loadingStates: {},

      addMessage: (bookId: string, message: ChatMessage) => {
        set((state) => ({
          chats: {
            ...state.chats,
            [bookId]: [...(state.chats[bookId] || []), message],
          },
        }));
      },

      setMessages: (bookId: string, messages: ChatMessage[]) => {
        set((state) => ({
          chats: {
            ...state.chats,
            [bookId]: messages,
          },
        }));
      },

      setLoading: (bookId: string, loading: boolean) => {
        set((state) => ({
          loadingStates: {
            ...state.loadingStates,
            [bookId]: loading,
          },
        }));
      },

      clearChat: (bookId: string) => {
        set((state) => {
          const newChats = { ...state.chats };
          delete newChats[bookId];
          return { chats: newChats };
        });
      },

      clearAllChats: () => {
        set({ chats: {}, loadingStates: {} });
      },

      getMessages: (bookId: string) => {
        return get().chats[bookId] || [];
      },

      isLoading: (bookId: string) => {
        return get().loadingStates[bookId] || false;
      },
    }),
    {
      name: 'chat-storage',
      // Only persist the chats, not loading states
      partialize: (state) => ({ chats: state.chats }),
    }
  )
);
