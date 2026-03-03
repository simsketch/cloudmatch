"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { RotateCcw, ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QuizOption } from "@/components/quiz-option";
import { CategoryFilter } from "@/components/category-filter";
import { DifficultyToggle } from "@/components/difficulty-toggle";
import { DirectionToggle } from "@/components/direction-toggle";
import { ScoreDisplay } from "@/components/score-display";
import { KeyboardHint } from "@/components/keyboard-hint";
import { useServices } from "@/hooks/use-services";
import { useGameState } from "@/hooks/use-game-state";
import { useProgress } from "@/hooks/use-progress";
import { useTimer } from "@/hooks/use-timer";
import { useKeyboard } from "@/hooks/use-keyboard";
import { shuffle, generateQuizOptions, calculateScore } from "@/lib/utils";
import { TIMER_DEFAULT, QUIZ_OPTIONS_COUNT } from "@/lib/constants";
import type { Category, Difficulty, Direction, ServiceMapping } from "@/types";

export function QuizGame() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [direction, setDirection] = useState<Direction>("aws-to-gcp");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  const {
    services: filteredServices,
    getSourceName,
    getTargetName,
    sourceProvider,
    targetProvider,
  } = useServices({ categories, difficulty, direction });

  const { markLearned, recordAttempt, updateBestStreak } = useProgress();

  const gameState = useGameState("quiz", direction);

  const [questionOrder, setQuestionOrder] = useState<ServiceMapping[]>([]);

  // Shuffle on client only to avoid hydration mismatch
  useEffect(() => {
    setQuestionOrder(shuffle(filteredServices));
    gameState.reset();
    setFinished(false);
    setSelectedOption(null);
    setRevealed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredServices, shuffleKey]);

  const current = questionOrder[gameState.currentIndex];

  const options = useMemo(() => {
    if (!current) return [];
    const correctAnswer = getTargetName(current);
    const allTargets = filteredServices.map(getTargetName);
    return generateQuizOptions(correctAnswer, allTargets, QUIZ_OPTIONS_COUNT);
  }, [current, filteredServices, getTargetName]);

  const correctAnswer = current ? getTargetName(current) : "";

  const handleExpire = useCallback(() => {
    if (!revealed && current) {
      setRevealed(true);
      gameState.recordAnswer(current.id, false, 0);
      recordAttempt(false);
    }
  }, [revealed, current, gameState, recordAttempt]);

  const timer = useTimer({
    duration: TIMER_DEFAULT,
    onExpire: handleExpire,
    autoStart: false,
  });

  // Start timer when question changes
  useEffect(() => {
    if (current && !finished) {
      timer.restart();
      setSelectedOption(null);
      setRevealed(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.currentIndex, current, finished]);

  const handleSelect = useCallback(
    (index: number) => {
      if (revealed || !current) return;
      setSelectedOption(index);
      setRevealed(true);
      timer.pause();

      const isCorrect = options[index] === correctAnswer;
      const points = calculateScore(
        isCorrect,
        gameState.streak,
        timer.timeRemaining,
        TIMER_DEFAULT
      );
      gameState.recordAnswer(current.id, isCorrect, points);
      recordAttempt(isCorrect);
      if (isCorrect) markLearned(current.id);
    },
    [revealed, current, options, correctAnswer, timer, gameState, recordAttempt, markLearned]
  );

  const handleNext = useCallback(() => {
    if (gameState.currentIndex >= questionOrder.length - 1) {
      setFinished(true);
      updateBestStreak("quiz", gameState.bestStreak);
      timer.pause();
    } else {
      gameState.nextQuestion();
    }
  }, [gameState, questionOrder.length, updateBestStreak, timer]);

  const handleRestart = useCallback(() => {
    gameState.reset();
    setFinished(false);
    setSelectedOption(null);
    setRevealed(false);
    setShuffleKey((k) => k + 1);
  }, [gameState]);

  const getOptionState = (index: number) => {
    if (!revealed) return selectedOption === index ? "selected" : "idle";
    if (options[index] === correctAnswer) return "correct";
    if (index === selectedOption) return "incorrect";
    return "idle";
  };

  useKeyboard(
    [
      { key: "1", handler: () => handleSelect(0) },
      { key: "2", handler: () => handleSelect(1) },
      { key: "3", handler: () => handleSelect(2) },
      { key: "4", handler: () => handleSelect(3) },
      { key: "Enter", handler: handleNext, preventDefault: true },
    ],
    !finished
  );

  // Finished screen
  if (finished) {
    const correctCount = gameState.answers.filter((a) => a.correct).length;
    const pct = Math.round((correctCount / gameState.answers.length) * 100);
    return (
      <div className="flex flex-col items-center gap-6 py-12">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/15 text-green-500">
          <Trophy className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-bold">Quiz Complete!</h2>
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
        <p className="text-sm text-muted-foreground">
          Best streak: {gameState.bestStreak}
        </p>
        <Button
          className="gap-1.5 bg-green-500 text-white hover:bg-green-600"
          onClick={handleRestart}
        >
          <RotateCcw className="h-4 w-4" /> Play Again
        </Button>
      </div>
    );
  }

  if (questionOrder.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 py-12">
        <div className="space-y-4">
          <CategoryFilter selected={categories} onChange={setCategories} />
          <DifficultyToggle value={difficulty} onChange={setDifficulty} />
        </div>
        <p className="text-muted-foreground">
          No services match your filters. Try adjusting them.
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

      {/* Score + progress */}
      <div className="flex w-full max-w-lg items-center justify-between">
        <ScoreDisplay
          score={gameState.score}
          streak={gameState.streak}
          bestStreak={gameState.bestStreak}
        />
        <span className="text-sm text-muted-foreground">
          {gameState.currentIndex + 1} / {questionOrder.length}
        </span>
      </div>

      {/* Timer bar */}
      <div className="h-1.5 w-full max-w-lg overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-green-500 transition-all duration-1000 ease-linear"
          style={{ width: `${timer.progress * 100}%` }}
        />
      </div>

      {/* Question */}
      {current && (
        <Card className="w-full max-w-lg p-6">
          <p className="mb-1 text-xs text-muted-foreground">{sourceProvider}</p>
          <h3 className="mb-1 text-xl font-bold">{getSourceName(current)}</h3>
          <p className="mb-6 text-sm text-muted-foreground">
            What is the {targetProvider} equivalent?
          </p>

          <div className="space-y-2">
            {options.map((option, i) => (
              <QuizOption
                key={option}
                label={option}
                index={i}
                state={getOptionState(i) as "idle" | "selected" | "correct" | "incorrect"}
                disabled={revealed}
                onClick={() => handleSelect(i)}
              />
            ))}
          </div>

          {revealed && (
            <div className="mt-4 flex justify-end">
              <Button
                className="gap-1.5 bg-green-500 text-white hover:bg-green-600"
                onClick={handleNext}
              >
                {gameState.currentIndex >= questionOrder.length - 1
                  ? "See Results"
                  : "Next Question"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Keyboard hints */}
      <KeyboardHint
        hints={[
          { key: "1-4", label: "Select answer" },
          { key: "Enter", label: "Next" },
        ]}
      />
    </div>
  );
}
