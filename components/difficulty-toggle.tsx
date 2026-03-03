"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Difficulty } from "@/types";

interface DifficultyToggleProps {
  value: Difficulty;
  onChange: (value: Difficulty) => void;
}

export function DifficultyToggle({ value, onChange }: DifficultyToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onChange(v as Difficulty)}
      className="gap-0 rounded-lg border border-border"
    >
      <ToggleGroupItem
        value="beginner"
        className="rounded-r-none data-[state=on]:bg-green-500/15 data-[state=on]:text-green-500"
      >
        Beginner
      </ToggleGroupItem>
      <ToggleGroupItem
        value="advanced"
        className="rounded-l-none border-l border-border data-[state=on]:bg-green-500/15 data-[state=on]:text-green-500"
      >
        Advanced
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
