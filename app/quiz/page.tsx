import { Header } from "@/components/header";
import { QuizGame } from "@/components/quiz-game";

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Quiz</h1>
          <p className="text-muted-foreground">
            Test your knowledge with timed multiple-choice questions
          </p>
        </div>
        <QuizGame />
      </main>
    </div>
  );
}
