export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface AccessibilityConfig {
  fontSize: 'normal' | 'large' | 'extra-large';
  darkMode: boolean;
  highContrast: boolean;
  speechEnabled: boolean;
}

export interface GameScore {
  gameId: string;
  score: number;
  completedAt: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MemoryCard {
  id: number;
  emoji: string;
  label: string;
  isMatched: boolean;
  isFlipped: boolean;
}

export interface TrueFalseStatement {
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface EmotionMatch {
  emotion: string;
  description: string;
  color: string;
}
