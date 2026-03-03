"use client";

import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

interface QuizOptionProps {
  label: string;
  index: number;
  state: "idle" | "selected" | "correct" | "incorrect";
  disabled: boolean;
  onClick: () => void;
}

const indexKeys = ["A", "B", "C", "D"];

export function QuizOption({ label, index, state, disabled, onClick }: QuizOptionProps) {
  return (
    <button
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
        state === "idle" &&
          "border-border bg-card hover:border-green-500/50 hover:bg-green-500/5",
        state === "selected" && "border-green-500 bg-green-500/10",
        state === "correct" &&
          "border-green-500 bg-green-500/15 text-green-500",
        state === "incorrect" &&
          "border-red-400 bg-red-400/15 text-red-400 animate-shake",
        disabled && state === "idle" && "opacity-40 cursor-not-allowed"
      )}
      onClick={onClick}
      disabled={disabled}
    >
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold",
          state === "correct" && "border-green-500 bg-green-500 text-white",
          state === "incorrect" && "border-red-400 bg-red-400 text-white",
          (state === "idle" || state === "selected") && "border-border bg-muted"
        )}
      >
        {state === "correct" ? (
          <Check className="h-3.5 w-3.5" />
        ) : state === "incorrect" ? (
          <X className="h-3.5 w-3.5" />
        ) : (
          indexKeys[index]
        )}
      </span>
      <span className="font-medium">{label}</span>
    </button>
  );
}
