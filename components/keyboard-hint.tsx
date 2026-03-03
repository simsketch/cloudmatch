interface KeyboardHintProps {
  hints: { key: string; label: string }[];
}

export function KeyboardHint({ hints }: KeyboardHintProps) {
  return (
    <div className="hidden items-center gap-3 text-xs text-muted-foreground md:flex">
      {hints.map(({ key, label }) => (
        <span key={key} className="flex items-center gap-1">
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">
            {key}
          </kbd>
          <span>{label}</span>
        </span>
      ))}
    </div>
  );
}
