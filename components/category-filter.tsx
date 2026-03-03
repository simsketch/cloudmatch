"use client";

import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

interface CategoryFilterProps {
  selected: Category[];
  onChange: (categories: Category[]) => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const toggle = (category: Category) => {
    if (selected.includes(category)) {
      onChange(selected.filter((c) => c !== category));
    } else {
      onChange([...selected, category]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant={selected.length === 0 ? "default" : "outline"}
        className={cn(
          "cursor-pointer select-none transition-colors",
          selected.length === 0 && "bg-green-500 hover:bg-green-600 text-white"
        )}
        onClick={() => onChange([])}
      >
        All
      </Badge>
      {CATEGORIES.map(({ value, label }) => (
        <Badge
          key={value}
          variant={selected.includes(value) ? "default" : "outline"}
          className={cn(
            "cursor-pointer select-none transition-colors",
            selected.includes(value) && "bg-green-500 hover:bg-green-600 text-white"
          )}
          onClick={() => toggle(value)}
        >
          {label}
        </Badge>
      ))}
    </div>
  );
}
