export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
  tags: string[];
  coverUrl: string;
  description: string;
  authorBio: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'author';
  content: string;
  createdAt: string; // ISO
};

export type BookFilter = {
  search: string;
  tags: string[];
  yearRange: [number, number];
};
