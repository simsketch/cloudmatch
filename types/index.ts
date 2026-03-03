export type CloudProvider = "aws" | "gcp";
export type Difficulty = "beginner" | "advanced";
export type Category =
  | "compute"
  | "storage"
  | "database"
  | "ai-ml"
  | "networking"
  | "security"
  | "devops"
  | "messaging"
  | "monitoring"
  | "analytics"
  | "containers";
export type GameMode = "flashcard" | "quiz" | "match";
export type Direction = "aws-to-gcp" | "gcp-to-aws";

export interface ServiceMapping {
  id: string;
  category: Category;
  difficulty: Difficulty;
  aws: { name: string; description: string };
  gcp: { name: string; description: string };
  notes: string;
}

export interface GameState {
  mode: GameMode;
  direction: Direction;
  score: number;
  streak: number;
  bestStreak: number;
  currentIndex: number;
  answers: { serviceId: string; correct: boolean }[];
}

export interface Progress {
  learnedServices: string[];
  totalAttempts: number;
  correctAttempts: number;
  bestStreaks: Record<GameMode, number>;
  lastPlayedAt: string;
}

export interface MatchPair {
  serviceId: string;
  source: string;
  target: string;
  matched: boolean;
}
