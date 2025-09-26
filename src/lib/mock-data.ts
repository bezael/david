import { Book, User } from './types';

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Atomic Habits',
    author: 'James Clear',
    year: 2018,
    tags: ['productivity', 'habits', 'self-improvement'],
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones. Tiny Changes, Remarkable Results.',
    authorBio: 'James Clear is a writer and speaker focused on habits, decision making, and continuous improvement. He is the author of the #1 New York Times bestseller Atomic Habits.'
  },
  {
    id: '2',
    title: 'The 7 Habits of Highly Effective People',
    author: 'Stephen R. Covey',
    year: 1989,
    tags: ['leadership', 'personal-development', 'effectiveness'],
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    description: 'Powerful Lessons in Personal Change. The 7 Habits of Highly Effective People has been a top-seller for 25 years.',
    authorBio: 'Stephen R. Covey was an American educator, author, businessman, and keynote speaker. His most popular book was The 7 Habits of Highly Effective People.'
  },
  {
    id: '3',
    title: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    year: 1937,
    tags: ['success', 'wealth', 'mindset'],
    coverUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    description: 'The Landmark Bestseller Now Revised and Updated for the 21st Century. Think and Grow Rich has been called the "Granddaddy of All Motivational Literature."',
    authorBio: 'Napoleon Hill was an American self-help author. He is best known for his book Think and Grow Rich which is among the 10 best selling self-help books of all time.'
  },
  {
    id: '4',
    title: 'The Power of Now',
    author: 'Eckhart Tolle',
    year: 1997,
    tags: ['mindfulness', 'spirituality', 'present-moment'],
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop',
    description: 'A Guide to Spiritual Enlightenment. The Power of Now is a guide to spiritual awakening from the creator of the #1 New York Times bestseller A New Earth.',
    authorBio: 'Eckhart Tolle is a spiritual teacher and self-help author. He is best known as the author of The Power of Now and A New Earth.'
  },
  {
    id: '5',
    title: 'Daring Greatly',
    author: 'Brené Brown',
    year: 2012,
    tags: ['vulnerability', 'courage', 'leadership'],
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    description: 'How the Courage to Be Vulnerable Transforms the Way We Live, Love, Parent, and Lead.',
    authorBio: 'Brené Brown is a research professor at the University of Houston where she holds the Huffington Foundation Endowed Chair at the Graduate College of Social Work.'
  }
];

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
};

export const availableTags = [
  'productivity',
  'habits',
  'self-improvement',
  'leadership',
  'personal-development',
  'effectiveness',
  'success',
  'wealth',
  'mindset',
  'mindfulness',
  'spirituality',
  'present-moment',
  'vulnerability',
  'courage'
];
