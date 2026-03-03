"use client";

import { useEffect, useState } from "react";
import { Flame, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScoreDisplayProps {
  score: number;
  streak: number;
  bestStreak: number;
}

export function ScoreDisplay({ score, streak, bestStreak }: ScoreDisplayProps) {
  const [popScore, setPopScore] = useState(false);
  const [popStreak, setPopStreak] = useState(false);

  useEffect(() => {
    if (score > 0) {
      setPopScore(true);
      const t = setTimeout(() => setPopScore(false), 300);
      return () => clearTimeout(t);
    }
  }, [score]);

  useEffect(() => {
    if (streak > 0) {
      setPopStreak(true);
      const t = setTimeout(() => setPopStreak(false), 500);
      return () => clearTimeout(t);
    }
  }, [streak]);

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1.5">
        <Trophy className="h-4 w-4 text-amber-400" />
        <span
          className={cn(
            "font-mono font-bold tabular-nums text-lg",
            popScore && "animate-score-pop"
          )}
        >
          {score}
        </span>
      </div>

      {streak > 0 && (
        <div
          className={cn(
            "flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-amber-500",
            popStreak && "animate-streak",
            streak >= 5 && "bg-red-500/15 text-red-400"
          )}
        >
          <Flame className="h-3.5 w-3.5" />
          <span className="font-mono text-sm font-bold">{streak}</span>
        </div>
      )}

      {bestStreak > 0 && (
        <span className="text-xs text-muted-foreground">Best: {bestStreak}</span>
      )}
    </div>
  );
}
