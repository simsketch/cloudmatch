import { Header } from "@/components/header";
import { MatchGame } from "@/components/match-game";

export default function MatchPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Match</h1>
          <p className="text-muted-foreground">
            Tap to connect matching AWS and GCP services
          </p>
        </div>
        <MatchGame />
      </main>
    </div>
  );
}
