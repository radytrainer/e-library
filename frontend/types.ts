
export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  rating: number;
  reviewsCount: number;
  category: string;
  description: string;
  reads?: string;
}

export interface User {
  name: string;
  role: 'reader' | 'author';
  avatarUrl: string;
  booksRead: number;
  streak: number;
  hoursRead: number;
}

export interface Review {
  id: string;
  userName: string;
  userInitials: string;
  rating: number;
  date: string;
  comment: string;
  helpfulCount: number;
}
