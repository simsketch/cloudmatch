import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateQuizOptions<T>(
  correct: T,
  pool: T[],
  count: number = 4
): T[] {
  const others = pool.filter((item) => item !== correct);
  const shuffledOthers = shuffle(others).slice(0, count - 1);
  return shuffle([correct, ...shuffledOthers]);
}

export function calculateScore(
  isCorrect: boolean,
  streak: number,
  timeRemaining: number,
  maxTime: number
): number {
  if (!isCorrect) return 0;
  const baseScore = 100;
  const streakBonus = Math.min(streak, 5) * 20;
  const timeBonus = Math.round((timeRemaining / maxTime) * 50);
  return baseScore + streakBonus + timeBonus;
}
