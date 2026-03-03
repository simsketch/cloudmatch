import type { Category, GameMode } from "@/types";

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "compute", label: "Compute" },
  { value: "storage", label: "Storage" },
  { value: "database", label: "Database" },
  { value: "ai-ml", label: "AI / ML" },
  { value: "networking", label: "Networking" },
  { value: "security", label: "Security" },
  { value: "devops", label: "DevOps" },
  { value: "messaging", label: "Messaging" },
  { value: "monitoring", label: "Monitoring" },
  { value: "analytics", label: "Analytics" },
  { value: "containers", label: "Containers" },
];

export const GAME_MODES: {
  value: GameMode;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    value: "flashcard",
    label: "Flashcards",
    description: "Flip cards to learn service mappings at your own pace",
    icon: "Layers",
  },
  {
    value: "quiz",
    label: "Quiz",
    description: "Test your knowledge with timed multiple-choice questions",
    icon: "Brain",
  },
  {
    value: "match",
    label: "Match",
    description: "Tap to connect matching AWS and GCP services",
    icon: "Cable",
  },
];

export const TIMER_DEFAULT = 15;
export const MATCH_PAIRS_PER_ROUND = 5;
export const QUIZ_OPTIONS_COUNT = 4;

export const DIFFICULTY_CONFIG = {
  beginner: { label: "Beginner", description: "~20 core services" },
  advanced: { label: "Advanced", description: "All 55+ services" },
} as const;
