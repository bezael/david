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
  },
  {
    id: '6',
    title: 'Mindset',
    author: 'Carol S. Dweck',
    year: 2006,
    tags: ['mindset', 'psychology', 'growth'],
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    description: 'The New Psychology of Success. How we can learn to fulfill our potential.',
    authorBio: 'Carol S. Dweck is a Stanford University psychologist and the author of Mindset: The New Psychology of Success.'
  },
  {
    id: '7',
    title: 'Deep Work',
    author: 'Cal Newport',
    year: 2016,
    tags: ['productivity', 'focus', 'work'],
    coverUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    description: 'Rules for Focused Success in a Distracted World. Deep work is the ability to focus without distraction on a cognitively demanding task.',
    authorBio: 'Cal Newport is a computer science professor at Georgetown University and the author of several books on productivity and work.'
  },
  {
    id: '8',
    title: 'Essentialism',
    author: 'Greg McKeown',
    year: 2014,
    tags: ['productivity', 'minimalism', 'focus'],
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop',
    description: 'The Disciplined Pursuit of Less. Essentialism is not about getting more done in less time. It\'s about getting only the right things done.',
    authorBio: 'Greg McKeown is a leadership and business strategist who has worked with companies like Apple, Google, and Facebook.'
  },
  {
    id: '9',
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    year: 2016,
    tags: ['mindset', 'attitude', 'life-philosophy'],
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    description: 'A Counterintuitive Approach to Living a Good Life. The book is a refreshing slap in the face for all of us who have decided that comfortable living, pain avoidance, and steady happiness are the primary goals of life.',
    authorBio: 'Mark Manson is a blogger and author known for his straightforward, no-nonsense approach to self-improvement and life advice.'
  },
  {
    id: '10',
    title: 'Drive',
    author: 'Daniel H. Pink',
    year: 2009,
    tags: ['motivation', 'psychology', 'work'],
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop',
    description: 'The Surprising Truth About What Motivates Us. Drive reveals the three elements of true motivation: autonomy, mastery, and purpose.',
    authorBio: 'Daniel H. Pink is an author and speaker who writes about business, work, and human behavior.'
  },
  {
    id: '11',
    title: 'Grit',
    author: 'Angela Duckworth',
    year: 2016,
    tags: ['perseverance', 'success', 'psychology'],
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    description: 'The Power of Passion and Perseverance. Grit is the combination of passion and perseverance for very long-term goals.',
    authorBio: 'Angela Duckworth is a psychologist and professor at the University of Pennsylvania, known for her research on grit and self-control.'
  },
  {
    id: '12',
    title: 'Make Time',
    author: 'Jake Knapp & John Zeratsky',
    year: 2018,
    tags: ['productivity', 'time-management', 'focus'],
    coverUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    description: 'How to Focus on What Matters Every Day. A framework for designing your day around what matters most.',
    authorBio: 'Jake Knapp and John Zeratsky are former Google employees who created the Sprint methodology and wrote about productivity and design.'
  },
  {
    id: '13',
    title: 'Show Your Work!',
    author: 'Austin Kleon',
    year: 2014,
    tags: ['creativity', 'sharing', 'networking'],
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop',
    description: '10 Ways to Share Your Creativity and Get Discovered. A guide to getting discovered through the process of sharing your work.',
    authorBio: 'Austin Kleon is a writer and artist who creates books and talks about creativity in the digital age.'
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
  'courage',
  'psychology',
  'growth',
  'focus',
  'work',
  'minimalism',
  'attitude',
  'life-philosophy',
  'motivation',
  'perseverance',
  'time-management',
  'creativity',
  'sharing',
  'networking'
];
