export type Screen =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'verify'
  | 'home'
  | 'therapists'
  | 'therapistProfile'
  | 'booking'
  | 'consult'
  | 'chat'
  | 'aiAssistant'
  | 'tests'
  | 'testRun'
  | 'testResults'
  | 'wellness'
  | 'wellnessDetail'
  | 'breathing'
  | 'subscription'
  | 'profile'
  | 'appointments'
  | 'favorites'
  | 'progress'
  | 'settings'
  | 'admin';

export type ConsultationType = 'video' | 'voice' | 'chat';

export type MoodLevel = 'great' | 'good' | 'okay' | 'low' | 'rough';

export interface Therapist {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  experienceYears: number;
  rating: number;
  reviewCount: number;
  pricePerSession: number;
  languages: string[];
  avatar: string;
  bio: string;
  qualifications: string[];
  availableSlots: string[];
  nextAvailable: string;
  verified: boolean;
  totalSessions: number;
}

export interface Review {
  id: string;
  therapistId: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Appointment {
  id: string;
  therapistId: string;
  therapistName: string;
  therapistAvatar: string;
  date: string;
  time: string;
  type: ConsultationType;
  status: 'upcoming' | 'completed' | 'cancelled';
  topic: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'therapist' | 'ai';
  text: string;
  time: string;
}

export interface TestQuestion {
  id: string;
  text: string;
  options: { label: string; value: number }[];
}

export interface MentalHealthTest {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  questions: TestQuestion[];
  scoring: { min: number; max: number; bands: { label: string; range: [number, number]; color: string }[] };
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  score: number;
  band: string;
  color: string;
  date: string;
}

export interface WellnessItem {
  id: string;
  type: 'article' | 'video' | 'meditation' | 'program';
  title: string;
  category: string;
  duration: string;
  cover: string;
  author: string;
  description: string;
  body?: string;
  steps?: { title: string; detail: string }[];
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  tagline: string;
  features: string[];
  highlighted: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  isPremium: boolean;
  isDemo: boolean;
  joinedDate: string;
}

export interface MoodEntry {
  id: string;
  level: MoodLevel;
  note: string;
  date: string;
}
