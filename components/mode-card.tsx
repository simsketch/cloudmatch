import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layers, Brain, Cable } from "lucide-react";
import type { GameMode } from "@/types";

const icons: Record<GameMode, React.ComponentType<{ className?: string }>> = {
  flashcard: Layers,
  quiz: Brain,
  match: Cable,
};

interface ModeCardProps {
  mode: GameMode;
  title: string;
  description: string;
}

export function ModeCard({ mode, title, description }: ModeCardProps) {
  const Icon = icons[mode];

  return (
    <Link href={`/${mode}`}>
      <Card className="group relative overflow-hidden transition-all hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/5">
        <CardHeader className="pb-4">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500 transition-colors group-hover:bg-green-500/20">
            <Icon className="h-5 w-5" />
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription className="text-sm">{description}</CardDescription>
        </CardHeader>
        <div className="px-6 pb-4">
          <Button variant="ghost" size="sm" className="gap-1.5 text-green-500 p-0 h-auto hover:bg-transparent hover:text-green-400">
            Play now <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Card>
    </Link>
  );
}
