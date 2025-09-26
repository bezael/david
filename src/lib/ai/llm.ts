import { Book, ChatMessage } from '../types';

export interface LLMProvider {
  /**
   * Generates an AI summary of a book with key points and takeaways
   */
  summarizeBook(book: Book): Promise<string>;

  /**
   * Generates a chat response as the book's author
   */
  chatAsAuthor(book: Book, messages: ChatMessage[]): Promise<ChatMessage>;
}

// TODO: Add real LLM provider implementations
// Example for future OpenAI integration:
// export class OpenAIProvider implements LLMProvider {
//   constructor(private apiKey: string) {}
//   
//   async summarizeBook(book: Book): Promise<string> {
//     // Implementation for OpenAI API
//   }
//   
//   async chatAsAuthor(book: Book, messages: ChatMessage[]): Promise<ChatMessage> {
//     // Implementation for OpenAI API
//   }
// }

// Example for future Gemini integration:
// export class GeminiProvider implements LLMProvider {
//   constructor(private apiKey: string) {}
//   
//   async summarizeBook(book: Book): Promise<string> {
//     // Implementation for Gemini API
//   }
//   
//   async chatAsAuthor(book: Book, messages: ChatMessage[]): Promise<ChatMessage> {
//     // Implementation for Gemini API
//   }
// }

/**
 * Factory function to get the current LLM provider
 * Can be configured via environment variables in the future
 */
export function getLLM(): LLMProvider {
  // For now, always return the mock provider
  // In the future, this can be configured based on environment variables
  const { MockLLMProvider } = require('./mock-llm');
  return new MockLLMProvider();
}
