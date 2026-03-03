"use client";

import { useState, useCallback } from "react";
import type { GameMode, Direction, GameState } from "@/types";

export function useGameState(mode: GameMode, direction: Direction = "aws-to-gcp") {
  const [state, setState] = useState<GameState>({
    mode,
    direction,
    score: 0,
    streak: 0,
    bestStreak: 0,
    currentIndex: 0,
    answers: [],
  });

  const setDirection = useCallback((dir: Direction) => {
    setState((prev) => ({ ...prev, direction: dir }));
  }, []);

  const recordAnswer = useCallback(
    (serviceId: string, correct: boolean, points: number = 0) => {
      setState((prev) => {
        const newStreak = correct ? prev.streak + 1 : 0;
        return {
          ...prev,
          score: prev.score + points,
          streak: newStreak,
          bestStreak: Math.max(prev.bestStreak, newStreak),
          answers: [...prev.answers, { serviceId, correct }],
        };
      });
    },
    []
  );

  const nextQuestion = useCallback(() => {
    setState((prev) => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
  }, []);

  const reset = useCallback(() => {
    setState({
      mode,
      direction: state.direction,
      score: 0,
      streak: 0,
      bestStreak: 0,
      currentIndex: 0,
      answers: [],
    });
  }, [mode, state.direction]);

  return {
    ...state,
    setDirection,
    recordAnswer,
    nextQuestion,
    reset,
  };
}
