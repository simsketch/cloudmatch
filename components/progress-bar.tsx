"use client";

import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  learned: number;
  total: number;
}

export function ProgressBar({ learned, total }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((learned / total) * 100) : 0;

  return (
    <div className="flex items-center gap-3">
      <Progress value={pct} className="h-2 flex-1 [&>div]:bg-green-500" />
      <span className="text-sm text-muted-foreground whitespace-nowrap">
        {learned} / {total} learned
      </span>
    </div>
  );
}
