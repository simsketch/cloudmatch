"use client";

import { useState, useEffect, useCallback } from "react";
import type { Progress, GameMode } from "@/types";

const STORAGE_KEY = "cloudmatch-progress";

const defaultProgress: Progress = {
  learnedServices: [],
  totalAttempts: 0,
  correctAttempts: 0,
  bestStreaks: { flashcard: 0, quiz: 0, match: 0 },
  lastPlayedAt: "",
};

function loadProgress(): Progress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(stored) };
  } catch {
    return defaultProgress;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setLoaded(true);
  }, []);

  const save = useCallback((updated: Progress) => {
    setProgress(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // localStorage full or unavailable
    }
  }, []);

  const markLearned = useCallback(
    (serviceId: string) => {
      const updated = { ...progress };
      if (!updated.learnedServices.includes(serviceId)) {
        updated.learnedServices = [...updated.learnedServices, serviceId];
      }
      updated.lastPlayedAt = new Date().toISOString();
      save(updated);
    },
    [progress, save]
  );

  const recordAttempt = useCallback(
    (correct: boolean) => {
      const updated = {
        ...progress,
        totalAttempts: progress.totalAttempts + 1,
        correctAttempts: progress.correctAttempts + (correct ? 1 : 0),
        lastPlayedAt: new Date().toISOString(),
      };
      save(updated);
    },
    [progress, save]
  );

  const updateBestStreak = useCallback(
    (mode: GameMode, streak: number) => {
      if (streak > (progress.bestStreaks[mode] || 0)) {
        const updated = {
          ...progress,
          bestStreaks: { ...progress.bestStreaks, [mode]: streak },
        };
        save(updated);
      }
    },
    [progress, save]
  );

  const resetProgress = useCallback(() => {
    save(defaultProgress);
  }, [save]);

  return {
    progress,
    loaded,
    markLearned,
    recordAttempt,
    updateBestStreak,
    resetProgress,
  };
}
