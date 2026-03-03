import { Header } from "@/components/header";
import { FlashcardGame } from "@/components/flashcard-game";

export default function FlashcardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Flashcards</h1>
          <p className="text-muted-foreground">
            Flip cards to learn service mappings at your own pace
          </p>
        </div>
        <FlashcardGame />
      </main>
    </div>
  );
}
