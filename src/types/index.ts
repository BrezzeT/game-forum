export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  joinDate: string;
  reputation: number;
  posts: number;
  topics: number;
}

export interface Topic {
  id: number;
  title: string;
  author: string;
  replies: number;
  views: number;
  lastPost: string;
}

export interface Post {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
}

export interface Category {
  id: number;
  title: string;
  description: string;
  topicsCount: number;
  postsCount: number;
}

export interface Activity {
  id: number;
  type: 'post' | 'topic';
  title: string;
  date: string;
} 