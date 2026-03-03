"use client";

import { useState, useCallback, useEffect } from "react";
import { RotateCcw, Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryFilter } from "@/components/category-filter";
import { DifficultyToggle } from "@/components/difficulty-toggle";
import { DirectionToggle } from "@/components/direction-toggle";
import { ScoreDisplay } from "@/components/score-display";
import { useServices } from "@/hooks/use-services";
import { useGameState } from "@/hooks/use-game-state";
import { useProgress } from "@/hooks/use-progress";
import { useTimer } from "@/hooks/use-timer";
import { shuffle, calculateScore } from "@/lib/utils";
import { MATCH_PAIRS_PER_ROUND, TIMER_DEFAULT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category, Difficulty, Direction, ServiceMapping } from "@/types";

interface MatchItem {
  id: string;
  serviceId: string;
  label: string;
  side: "source" | "target";
  matched: boolean;
  wrong: boolean;
}

export function MatchGame() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [direction, setDirection] = useState<Direction>("aws-to-gcp");
  const [round, setRound] = useState(0);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [sourceItems, setSourceItems] = useState<MatchItem[]>([]);
  const [targetItems, setTargetItems] = useState<MatchItem[]>([]);
  const [roundComplete, setRoundComplete] = useState(false);
  const [finished, setFinished] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  const {
    services: filteredServices,
    getSourceName,
    getTargetName,
    sourceProvider,
    targetProvider,
  } = useServices({ categories, difficulty, direction });

  const gameState = useGameState("match", direction);
  const { markLearned, recordAttempt, updateBestStreak } = useProgress();

  const timer = useTimer({
    duration: TIMER_DEFAULT * 3,
    autoStart: false,
  });

  const [rounds, setRounds] = useState<ServiceMapping[][]>([]);

  // Shuffle on client only to avoid hydration mismatch
  useEffect(() => {
    const shuffled = shuffle(filteredServices);
    const chunks: ServiceMapping[][] = [];
    for (let i = 0; i < shuffled.length; i += MATCH_PAIRS_PER_ROUND) {
      chunks.push(shuffled.slice(i, i + MATCH_PAIRS_PER_ROUND));
    }
    setRounds(chunks);
    setRound(0);
  }, [filteredServices, shuffleKey]);

  const totalRounds = rounds.length;
  const currentRoundServices = rounds[round] || [];

  // Initialize round items
  useEffect(() => {
    if (currentRoundServices.length === 0) return;

    const sources: MatchItem[] = shuffle(
      currentRoundServices.map((s) => ({
        id: `source-${s.id}`,
        serviceId: s.id,
        label: getSourceName(s),
        side: "source" as const,
        matched: false,
        wrong: false,
      }))
    );

    const targets: MatchItem[] = shuffle(
      currentRoundServices.map((s) => ({
        id: `target-${s.id}`,
        serviceId: s.id,
        label: getTargetName(s),
        side: "target" as const,
        matched: false,
        wrong: false,
      }))
    );

    setSourceItems(sources);
    setTargetItems(targets);
    setSelectedSource(null);
    setSelectedTarget(null);
    setRoundComplete(false);
    timer.restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, shuffleKey, currentRoundServices.length]);

  // Check match when both selected
  useEffect(() => {
    if (!selectedSource || !selectedTarget) return;

    const source = sourceItems.find((s) => s.id === selectedSource);
    const target = targetItems.find((t) => t.id === selectedTarget);
    if (!source || !target) return;

    const isCorrect = source.serviceId === target.serviceId;

    if (isCorrect) {
      const points = calculateScore(true, gameState.streak, timer.timeRemaining, TIMER_DEFAULT * 3);
      gameState.recordAnswer(source.serviceId, true, points);
      recordAttempt(true);
      markLearned(source.serviceId);

      setSourceItems((prev) =>
        prev.map((s) =>
          s.id === selectedSource ? { ...s, matched: true } : s
        )
      );
      setTargetItems((prev) =>
        prev.map((t) =>
          t.id === selectedTarget ? { ...t, matched: true } : t
        )
      );
    } else {
      gameState.recordAnswer(source.serviceId, false, 0);
      recordAttempt(false);

      // Show wrong animation
      setSourceItems((prev) =>
        prev.map((s) =>
          s.id === selectedSource ? { ...s, wrong: true } : s
        )
      );
      setTargetItems((prev) =>
        prev.map((t) =>
          t.id === selectedTarget ? { ...t, wrong: true } : t
        )
      );

      setTimeout(() => {
        setSourceItems((prev) =>
          prev.map((s) => ({ ...s, wrong: false }))
        );
        setTargetItems((prev) =>
          prev.map((t) => ({ ...t, wrong: false }))
        );
      }, 500);
    }

    setSelectedSource(null);
    setSelectedTarget(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSource, selectedTarget]);

  // Check round completion
  useEffect(() => {
    if (sourceItems.length > 0 && sourceItems.every((s) => s.matched)) {
      setRoundComplete(true);
      timer.pause();
    }
  }, [sourceItems, timer]);

  const handleSourceClick = (id: string) => {
    const item = sourceItems.find((s) => s.id === id);
    if (!item || item.matched) return;
    setSelectedSource(id === selectedSource ? null : id);
  };

  const handleTargetClick = (id: string) => {
    const item = targetItems.find((t) => t.id === id);
    if (!item || item.matched) return;

    if (selectedSource) {
      setSelectedTarget(id);
    } else {
      setSelectedTarget(id === selectedTarget ? null : id);
    }
  };

  const handleNextRound = useCallback(() => {
    if (round >= totalRounds - 1) {
      setFinished(true);
      updateBestStreak("match", gameState.bestStreak);
    } else {
      setRound((r) => r + 1);
    }
  }, [round, totalRounds, updateBestStreak, gameState.bestStreak]);

  const handleRestart = useCallback(() => {
    gameState.reset();
    setRound(0);
    setFinished(false);
    setShuffleKey((k) => k + 1);
  }, [gameState]);

  // Finished screen
  if (finished) {
    const correctCount = gameState.answers.filter((a) => a.correct).length;
    const pct =
      gameState.answers.length > 0
        ? Math.round((correctCount / gameState.answers.length) * 100)
        : 0;
    return (
      <div className="flex flex-col items-center gap-6 py-12">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/15 text-green-500">
          <Trophy className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-bold">Match Complete!</h2>
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold">{gameState.score}</div>
            <div className="text-sm text-muted-foreground">Score</div>
          </div>
          <div>
            <div className="text-3xl font-bold">
              {correctCount}/{gameState.answers.length}
            </div>
            <div className="text-sm text-muted-foreground">Correct</div>
          </div>
          <div>
            <div className="text-3xl font-bold">{pct}%</div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
        </div>
        <Button
          className="gap-1.5 bg-green-500 text-white hover:bg-green-600"
          onClick={handleRestart}
        >
          <RotateCcw className="h-4 w-4" /> Play Again
        </Button>
      </div>
    );
  }

  if (filteredServices.length < 2) {
    return (
      <div className="flex flex-col items-center gap-6 py-12">
        <div className="space-y-4">
          <CategoryFilter selected={categories} onChange={setCategories} />
          <DifficultyToggle value={difficulty} onChange={setDifficulty} />
        </div>
        <p className="text-muted-foreground">
          Need at least 2 services to play. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Controls */}
      <div className="flex w-full max-w-2xl flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <DirectionToggle value={direction} onChange={setDirection} />
          <DifficultyToggle value={difficulty} onChange={setDifficulty} />
        </div>
        <CategoryFilter selected={categories} onChange={setCategories} />
      </div>

      {/* Score + round */}
      <div className="flex w-full max-w-2xl items-center justify-between">
        <ScoreDisplay
          score={gameState.score}
          streak={gameState.streak}
          bestStreak={gameState.bestStreak}
        />
        <span className="text-sm text-muted-foreground">
          Round {round + 1} / {totalRounds}
        </span>
      </div>

      {/* Timer bar */}
      <div className="h-1.5 w-full max-w-2xl overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-green-500 transition-all duration-1000 ease-linear"
          style={{ width: `${timer.progress * 100}%` }}
        />
      </div>

      {/* Match columns */}
      <div className="grid w-full max-w-2xl grid-cols-2 gap-4">
        {/* Source column */}
        <div className="space-y-2">
          <h3 className="mb-3 text-center text-sm font-medium text-muted-foreground">
            {sourceProvider}
          </h3>
          {sourceItems.map((item) => (
            <button
              key={item.id}
              className={cn(
                "w-full min-h-[48px] rounded-xl border px-4 py-3 text-center font-medium transition-all text-sm sm:text-base",
                item.matched &&
                  "animate-match-out border-green-500/30 bg-green-500/10 text-green-500 opacity-60",
                item.wrong && "animate-shake border-red-400 bg-red-400/10",
                !item.matched &&
                  !item.wrong &&
                  selectedSource === item.id &&
                  "border-green-500 bg-green-500/10 ring-2 ring-green-500/30",
                !item.matched &&
                  !item.wrong &&
                  selectedSource !== item.id &&
                  "border-border bg-card hover:border-green-500/50"
              )}
              onClick={() => handleSourceClick(item.id)}
              disabled={item.matched}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Target column */}
        <div className="space-y-2">
          <h3 className="mb-3 text-center text-sm font-medium text-muted-foreground">
            {targetProvider}
          </h3>
          {targetItems.map((item) => (
            <button
              key={item.id}
              className={cn(
                "w-full min-h-[48px] rounded-xl border px-4 py-3 text-center font-medium transition-all text-sm sm:text-base",
                item.matched &&
                  "animate-match-out border-green-500/30 bg-green-500/10 text-green-500 opacity-60",
                item.wrong && "animate-shake border-red-400 bg-red-400/10",
                !item.matched &&
                  !item.wrong &&
                  selectedTarget === item.id &&
                  "border-green-500 bg-green-500/10 ring-2 ring-green-500/30",
                !item.matched &&
                  !item.wrong &&
                  selectedTarget !== item.id &&
                  "border-border bg-card hover:border-green-500/50"
              )}
              onClick={() => handleTargetClick(item.id)}
              disabled={item.matched}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Round complete overlay */}
      {roundComplete && (
        <div className="animate-fade-in">
          <Button
            className="gap-1.5 bg-green-500 text-white hover:bg-green-600"
            onClick={handleNextRound}
          >
            {round >= totalRounds - 1 ? "See Results" : "Next Round"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Tap a {sourceProvider} service, then tap its {targetProvider} match
      </p>
    </div>
  );
}
