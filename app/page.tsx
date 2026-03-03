"use client";

import { Cloud } from "lucide-react";
import { Header } from "@/components/header";
import { ModeCard } from "@/components/mode-card";
import { StatsBanner } from "@/components/stats-banner";
import { ProgressBar } from "@/components/progress-bar";
import { useProgress } from "@/hooks/use-progress";
import { services } from "@/data/services";
import { GAME_MODES } from "@/lib/constants";

export default function Home() {
  const { progress, loaded } = useProgress();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-12">
        {/* Hero */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1.5 text-sm text-green-500">
            <Cloud className="h-4 w-4" />
            AWS ↔ GCP Service Mapper
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Learn Cloud Service
            <br />
            <span className="text-green-500">Mappings Fast</span>
          </h1>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Master the equivalent services between AWS and GCP through interactive
            flashcards, quizzes, and matching games. Perfect for multi-cloud
            engineers and certification prep.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-10">
          <StatsBanner />
        </div>

        {/* Progress */}
        {loaded && progress.learnedServices.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">
              Your Progress
            </h2>
            <ProgressBar
              learned={progress.learnedServices.length}
              total={services.length}
            />
          </div>
        )}

        {/* Game Modes */}
        <div className="mb-8">
          <h2 className="mb-4 text-sm font-medium text-muted-foreground">
            Choose a Mode
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {GAME_MODES.map(({ value, label, description }) => (
              <ModeCard
                key={value}
                mode={value}
                title={label}
                description={description}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
