"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Check, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/service-card";
import { CategoryFilter } from "@/components/category-filter";
import { DifficultyToggle } from "@/components/difficulty-toggle";
import { DirectionToggle } from "@/components/direction-toggle";
import { ProgressBar } from "@/components/progress-bar";
import { KeyboardHint } from "@/components/keyboard-hint";
import { useServices } from "@/hooks/use-services";
import { useProgress } from "@/hooks/use-progress";
import { useKeyboard } from "@/hooks/use-keyboard";
import { useSwipe } from "@/hooks/use-swipe";
import { shuffle } from "@/lib/utils";
import type { Category, Difficulty, Direction, ServiceMapping } from "@/types";

export function FlashcardGame() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [direction, setDirection] = useState<Direction>("aws-to-gcp");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [shuffledServices, setShuffledServices] = useState<ServiceMapping[]>([]);

  const { progress, markLearned } = useProgress();
  const {
    services,
    getSourceName,
    getTargetName,
    getSourceDescription,
    getTargetDescription,
    sourceProvider,
    targetProvider,
  } = useServices({ categories, difficulty, direction });

  // Shuffle on client only to avoid hydration mismatch
  useEffect(() => {
    setShuffledServices(shuffle(services));
    setCurrentIndex(0);
    setFlipped(false);
  }, [services, shuffleKey]);

  const current = shuffledServices[currentIndex];
  const total = shuffledServices.length;

  const goNext = useCallback(() => {
    if (currentIndex < total - 1) {
      setFlipped(false);
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, total]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setFlipped(false);
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  const toggleFlip = useCallback(() => setFlipped((f) => !f), []);

  const handleKnew = useCallback(() => {
    if (current) markLearned(current.id);
    goNext();
  }, [current, markLearned, goNext]);

  const handleLearning = useCallback(() => {
    goNext();
  }, [goNext]);

  const handleReshuffle = useCallback(() => {
    setCurrentIndex(0);
    setFlipped(false);
    setShuffleKey((k) => k + 1);
  }, []);

  useKeyboard([
    { key: "ArrowRight", handler: goNext },
    { key: "ArrowLeft", handler: goPrev },
    { key: " ", handler: toggleFlip },
    { key: "k", handler: handleKnew },
    { key: "l", handler: handleLearning },
  ]);

  const swipeHandlers = useSwipe({
    onSwipeLeft: goNext,
    onSwipeRight: goPrev,
  });

  const learnedInSet = shuffledServices.filter((s) =>
    progress.learnedServices.includes(s.id)
  ).length;

  if (total === 0) {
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

      {/* Progress */}
      <div className="w-full max-w-lg">
        <ProgressBar learned={learnedInSet} total={total} />
      </div>

      {/* Card counter */}
      <p className="text-sm text-muted-foreground">
        Card {currentIndex + 1} of {total}
      </p>

      {/* Flashcard */}
      {current && (
        <div className="w-full max-w-lg" {...swipeHandlers}>
        <ServiceCard
          key={current.id}
          frontTitle={getSourceName(current)}
          frontDescription={getSourceDescription(current)}
          frontProvider={sourceProvider}
          backTitle={getTargetName(current)}
          backDescription={getTargetDescription(current)}
          backProvider={targetProvider}
          notes={current.notes}
          flipped={flipped}
          onFlip={toggleFlip}
        />
        </div>
      )}

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={goPrev}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          className="gap-1.5 text-red-400 border-red-400/30 hover:bg-red-400/10"
          onClick={handleLearning}
        >
          <X className="h-4 w-4" /> Still learning
        </Button>

        <Button
          className="gap-1.5 bg-green-500 text-white hover:bg-green-600"
          onClick={handleKnew}
        >
          <Check className="h-4 w-4" /> I knew this
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={goNext}
          disabled={currentIndex >= total - 1}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Reshuffle */}
      <Button
        variant="ghost"
        size="sm"
        className="gap-1.5 text-muted-foreground"
        onClick={handleReshuffle}
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reshuffle
      </Button>

      {/* Keyboard hints */}
      <KeyboardHint
        hints={[
          { key: "←→", label: "Navigate" },
          { key: "Space", label: "Flip" },
          { key: "K", label: "Knew it" },
          { key: "L", label: "Learning" },
        ]}
      />
    </div>
  );
}
