import { ReactNode } from 'react';

export enum SubscriptionStatus {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM',
  TRIAL = 'TRIAL',
}

export interface User {
  name: string;
  subscription: SubscriptionStatus;
  trialEnds: Date | null;
  dailyMessages: number;
}

export enum MessageSender {
  USER = 'USER',
  BOT = 'BOT',
}

export interface Message {
  sender: MessageSender;
  text: string;
  timestamp: Date;
}

export type View = 'dashboard' | 'chat' | 'tests' | 'doctors' | 'pricing';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
  bio: string;
  languages: string[];
}

export interface Test {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  systemPrompt: string;
}