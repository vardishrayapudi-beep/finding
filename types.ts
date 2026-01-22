
export type User = {
  id: string;
  email: string;
  name: string;
  role: 'researcher' | 'verifier' | 'admin';
  isPremium: boolean;
  contributions: number;
  reputationScore: number;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  sources?: Source[];
};

export type Source = {
  name: string;
  url: string;
  category: string;
  trustScore: number; // 0-100
  authorityScore: number; // 0-100
  citationCount: number;
  lastVerified: string;
  description: string;
  pros: string[];
  cons: string[];
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'alert' | 'success';
  timestamp: number;
  read: boolean;
};

export enum AppTab {
  CHAT = 'chat',
  LIBRARY = 'library',
  LEADERBOARD = 'leaderboard',
  NOTIFICATIONS = 'notifications',
  UPGRADE = 'upgrade'
}
