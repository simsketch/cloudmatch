"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Cloud, Layers, Brain, Cable, Sun, Moon, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useProgress } from "@/hooks/use-progress";

const navItems = [
  { href: "/flashcard", label: "Flashcards", icon: Layers },
  { href: "/quiz", label: "Quiz", icon: Brain },
  { href: "/match", label: "Match", icon: Cable },
];

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { resetProgress } = useProgress();
  const [resetOpen, setResetOpen] = useState(false);

  const handleReset = () => {
    resetProgress();
    setResetOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Cloud className="h-5 w-5 text-green-500" />
          <span className="hidden sm:inline">CloudMatch</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <Button
                variant={pathname === href ? "secondary" : "ghost"}
                size="sm"
                className={cn(
                  "gap-1.5 text-sm",
                  pathname === href && "bg-green-500/10 text-green-500"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Button>
            </Link>
          ))}

          <Dialog open={resetOpen} onOpenChange={setResetOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-8 w-8 p-0 text-muted-foreground"
                title="Reset progress"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="sr-only">Reset progress</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Reset Progress</DialogTitle>
                <DialogDescription>
                  This will clear all your learned services, scores, and streaks.
                  This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setResetOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleReset}
                >
                  Reset Everything
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            variant="ghost"
            size="sm"
            className="ml-1 h-8 w-8 p-0"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
