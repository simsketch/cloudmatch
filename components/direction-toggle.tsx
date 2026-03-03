"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ArrowRight } from "lucide-react";
import type { Direction } from "@/types";

interface DirectionToggleProps {
  value: Direction;
  onChange: (value: Direction) => void;
}

export function DirectionToggle({ value, onChange }: DirectionToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onChange(v as Direction)}
      className="gap-0 rounded-lg border border-border"
    >
      <ToggleGroupItem
        value="aws-to-gcp"
        className="gap-1 rounded-r-none data-[state=on]:bg-green-500/15 data-[state=on]:text-green-500"
      >
        AWS <ArrowRight className="h-3 w-3" /> GCP
      </ToggleGroupItem>
      <ToggleGroupItem
        value="gcp-to-aws"
        className="gap-1 rounded-l-none border-l border-border data-[state=on]:bg-green-500/15 data-[state=on]:text-green-500"
      >
        GCP <ArrowRight className="h-3 w-3" /> AWS
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
