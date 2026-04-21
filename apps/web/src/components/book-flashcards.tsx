"use client";

import { Button } from "@Kutubee-flash-cards/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@Kutubee-flash-cards/ui/components/card";
import { cn } from "@Kutubee-flash-cards/ui/lib/utils";
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Sparkles, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";

import type { BookData } from "@/data/books";

type DeckStage = "ready" | "playing" | "completed";

export default function BookFlashcards({ book }: { book: BookData }) {
  const [stage, setStage] = useState<DeckStage>("ready");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const currentCard = book.flashCards[index];
  const progressRatio = useMemo(() => (index + 1) / book.flashCards.length, [index, book.flashCards.length]);

  if (!currentCard) {
    return null;
  }

  const goPrevious = () => {
    setIndex((current) => (current === 0 ? book.flashCards.length - 1 : current - 1));
    setFlipped(false);
  };

  const goNext = () => {
    if (index === book.flashCards.length - 1) {
      setStage("completed");
      setFlipped(false);
      return;
    }

    setIndex((current) => current + 1);
    setFlipped(false);
  };

  const resetDeck = () => {
    setIndex(0);
    setFlipped(false);
    setStage("ready");
  };

  const speakCard = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${currentCard.term}. ${currentCard.meaning}. ${currentCard.line}`,
    );
    utterance.rate = 0.93;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  if (stage === "ready") {
    return (
      <Card className="animate-rise-in border-border/70 bg-card/85">
        <CardHeader className="items-center text-center">
          <div className="mb-2 flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <BookOpen />
          </div>
          <CardTitle className="text-2xl font-semibold sm:text-3xl">Flash Card Challenge</CardTitle>
          <CardDescription className="max-w-xl text-sm sm:text-base">
            You finished reading {book.title}. Flip each card to review the vocabulary and key idea.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-center border-border/70">
          <Button type="button" size="lg" onClick={() => setStage("playing")}>
            <Sparkles data-icon="inline-start" />
            Start Flashcards
          </Button>
        </CardFooter>
      </Card>
    );
  }

  if (stage === "completed") {
    return (
      <Card className="animate-rise-in border-border/70 bg-card/85">
        <CardHeader className="items-center text-center">
          <div className="mb-2 flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <CheckCircle2 />
          </div>
          <CardTitle className="text-2xl font-semibold sm:text-3xl">Great Job</CardTitle>
          <CardDescription className="max-w-xl text-sm sm:text-base">
            You completed all {book.flashCards.length} flash cards for {book.title}.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-center border-border/70">
          <Button type="button" variant="outline" size="lg" onClick={resetDeck}>
            <RotateCcw data-icon="inline-start" />
            Review Again
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="animate-rise-in grid gap-5 lg:grid-cols-[1fr_300px]">
      <Card className="border-border/70 bg-card/85">
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="text-lg font-semibold sm:text-xl">{book.title} Flashcards</CardTitle>
            <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Card {index + 1} / {book.flashCards.length}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-linear-to-r from-primary to-chart-2 transition-all duration-300"
              style={{ width: `${Math.max(progressRatio * 100, 6)}%` }}
            />
          </div>
        </CardHeader>
        <CardContent>
          <button
            type="button"
            onClick={() => setFlipped((value) => !value)}
            className="group relative mx-auto h-80 w-full max-w-2xl cursor-pointer perspective-distant rounded-3xl focus-visible:outline-none md:h-96"
            aria-label="Flip flash card"
          >
            <span
              className={cn(
                "relative block h-full w-full rounded-3xl transition-transform duration-700 transform-3d",
                flipped && "transform-[rotateY(180deg)]",
              )}
            >
              <span className="absolute inset-0 flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-linear-to-br from-card to-background p-7 text-left shadow-[0_20px_60px_-45px] shadow-foreground/50 backface-hidden sm:p-10">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Front • Question
                  </p>
                  <h3 className="text-balance text-2xl font-semibold leading-snug sm:text-4xl">{currentCard.term}</h3>
                </div>
                <p className="text-xs text-muted-foreground sm:text-sm">Tap to reveal answer</p>
              </span>

              <span className="absolute inset-0 flex h-full flex-col justify-between rounded-3xl border border-primary/30 bg-linear-to-br from-primary/20 via-primary/8 to-chart-1/20 p-7 text-left shadow-[0_20px_60px_-45px] shadow-primary/60 backface-hidden transform-[rotateY(180deg)] sm:p-10">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Back • Answer
                  </p>
                  <p className="text-balance text-lg font-medium leading-relaxed sm:text-2xl">{currentCard.meaning}</p>
                </div>
                <p className="text-sm text-muted-foreground">{currentCard.line}</p>
              </span>
            </span>
          </button>
        </CardContent>
        <CardFooter className="justify-between border-border/70">
          <Button type="button" variant="outline" onClick={goPrevious}>
            <ChevronLeft data-icon="inline-start" />
            Previous
          </Button>
          <Button type="button" variant="outline" onClick={speakCard}>
            <Volume2 data-icon="inline-start" />
            Play Audio
          </Button>
          <Button type="button" onClick={goNext}>
            {index === book.flashCards.length - 1 ? "Finish Deck" : "Next"}
            <ChevronRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>

      <Card className="border-border/70 bg-card/85">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Session Notes</CardTitle>
          <CardDescription>Quick guidance for this review mode.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>Flip each card to check your understanding.</p>
          <p>Use Play Audio to hear pronunciation and context.</p>
          <p>Complete the deck to unlock celebration state.</p>
        </CardContent>
      </Card>
    </div>
  );
}
