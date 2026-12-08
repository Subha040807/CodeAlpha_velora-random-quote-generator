export type Category =
  | 'Peace'
  | 'Hope'
  | 'Growth'
  | 'Dreams'
  | 'Courage'
  | 'Motivation'
  | 'Loneliness'
  | 'Love'
  | 'Healing';

export type Mood =
  | 'Happy'
  | 'Ambitious'
  | 'Lost'
  | 'Anxious'
  | 'Unmotivated'
  | 'Hopeful'
  | 'Confident'
  | 'Peaceful';

export type PageId =
  | 'home'
  | 'search'
  | 'discover'
  | 'mood'
  | 'liked'
  | 'saved'
  | 'collections'
  | 'journey'
  | 'studio'
  | 'settings';

export interface Quote {
  id: string;
  text: string;
  author: string;
  category: Category;
  moods: Mood[];
  tags: string[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  quoteIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface HistoryEntry {
  quoteId: string;
  viewedAt: string;
}

export interface ReflectionEntry {
  id: string;
  date: string;
  content: string;
  mood?: Mood;
  quoteId?: string;
}

export interface IntentionEntry {
  id: string;
  date: string;
  text: string;
  completed: boolean;
}

export interface JourneyData {
  streak: number;
  lastVisitDate: string;
  totalVisits: number;
  activeDays: string[];
  reflections: ReflectionEntry[];
  intentions: IntentionEntry[];
}

export type ThemeMode = 'light' | 'dark';

export interface VeloraState {
  theme: ThemeMode;
  likedIds: string[];
  savedIds: string[];
  collections: Collection[];
  history: HistoryEntry[];
  dailyQuoteId: string;
  dailyQuoteDate: string;
  journey: JourneyData;
}
