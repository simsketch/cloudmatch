"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  frontTitle: string;
  frontDescription: string;
  frontProvider: string;
  backTitle: string;
  backDescription: string;
  backProvider: string;
  notes: string;
  flipped?: boolean;
  onFlip?: () => void;
}

export function ServiceCard({
  frontTitle,
  frontDescription,
  frontProvider,
  backTitle,
  backDescription,
  backProvider,
  notes,
  flipped = false,
  onFlip,
}: ServiceCardProps) {
  return (
    <div
      className="perspective w-full max-w-lg cursor-pointer select-none"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onFlip?.();
        }
      }}
    >
      <div
        className={cn(
          "preserve-3d relative h-80 w-full max-w-lg transition-transform duration-500",
          flipped && "rotate-y-180"
        )}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 shadow-lg overflow-hidden">
          <span className="mb-3 rounded-full border border-border bg-muted px-3 py-0.5 text-xs font-medium text-muted-foreground">
            {frontProvider}
          </span>
          <h3 className="mb-2 text-2xl font-bold">{frontTitle}</h3>
          <p className="text-center text-sm text-muted-foreground">
            {frontDescription}
          </p>
          <p className="mt-6 text-xs text-muted-foreground/60">
            Tap to reveal
          </p>
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-green-500/30 bg-card p-6 shadow-lg overflow-hidden">
          <span className="mb-3 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-0.5 text-xs font-medium text-green-500">
            {backProvider}
          </span>
          <h3 className="mb-2 text-2xl font-bold text-green-500">{backTitle}</h3>
          <p className="text-center text-sm text-muted-foreground">
            {backDescription}
          </p>
          {notes && (
            <p className="mt-4 rounded-lg bg-muted/50 px-3 py-2 text-center text-xs text-muted-foreground">
              {notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
