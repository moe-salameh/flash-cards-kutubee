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
import { Input } from "@Kutubee-flash-cards/ui/components/input";
import { cn } from "@Kutubee-flash-cards/ui/lib/utils";
import { useState, type FormEvent } from "react";

import type { BookData } from "@/data/books";

type WordFeedback = {
  tone: "success" | "error";
  text: string;
} | null;

export default function BookChallenges({ book }: { book: BookData }) {
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const [activePuzzleIndex, setActivePuzzleIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [wordScore, setWordScore] = useState(0);
  const [wordFeedback, setWordFeedback] = useState<WordFeedback>(null);
  const [wordSolved, setWordSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [wordGameComplete, setWordGameComplete] = useState(false);

  const question = book.quiz[activeQuestionIndex];
  const puzzle = book.wordPuzzles[activePuzzleIndex];

  if (!question || !puzzle) {
    return null;
  }

  const questionAnswered = selectedAnswer !== null;
  const selectedAnswerCorrect = selectedAnswer === question.answer;

  const chooseAnswer = (answer: string) => {
    if (questionAnswered || quizComplete) {
      return;
    }

    setSelectedAnswer(answer);

    if (answer === question.answer) {
      setQuizScore((currentScore) => currentScore + 1);
    }
  };

  const moveToNextQuestion = () => {
    if (!questionAnswered) {
      return;
    }

    if (activeQuestionIndex === book.quiz.length - 1) {
      setQuizComplete(true);
      return;
    }

    setActiveQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedAnswer(null);
  };

  const restartQuiz = () => {
    setActiveQuestionIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizComplete(false);
  };

  const handleWordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (wordSolved || wordGameComplete) {
      return;
    }

    const normalizedGuess = guess.trim().toLowerCase();
    const normalizedAnswer = puzzle.answer.toLowerCase();

    if (!normalizedGuess) {
      setWordFeedback({ tone: "error", text: "Type a guess before checking." });
      return;
    }

    if (normalizedGuess === normalizedAnswer) {
      setWordSolved(true);
      setWordScore((currentScore) => currentScore + 1);
      setWordFeedback({ tone: "success", text: "Correct. Great vocabulary move." });
      return;
    }

    setWordFeedback({ tone: "error", text: "Not quite. Try one more time." });
  };

  const moveToNextPuzzle = () => {
    if (!wordSolved) {
      return;
    }

    if (activePuzzleIndex === book.wordPuzzles.length - 1) {
      setWordGameComplete(true);
      return;
    }

    setActivePuzzleIndex((currentIndex) => currentIndex + 1);
    setGuess("");
    setWordFeedback(null);
    setWordSolved(false);
    setShowHint(false);
  };

  const restartWordGame = () => {
    setActivePuzzleIndex(0);
    setGuess("");
    setWordScore(0);
    setWordFeedback(null);
    setWordSolved(false);
    setShowHint(false);
    setWordGameComplete(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="animate-rise-in border border-border/70 bg-card/80 [animation-delay:90ms]">
        <CardHeader className="gap-2">
          <CardTitle className="text-base font-semibold">Story Questions</CardTitle>
          <CardDescription>Answer questions based on details from this specific book.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {quizComplete ? (
            <div className="flex flex-col gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
              <p className="text-sm font-medium">Quiz finished.</p>
              <p className="text-sm text-muted-foreground">
                Your score: {quizScore} / {book.quiz.length}
              </p>
              <Button type="button" variant="outline" onClick={restartQuiz}>
                Play Quiz Again
              </Button>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium">{question.question}</p>
              <div className="flex flex-col gap-2">
                {question.options.map((option) => {
                  const isCorrectOption = option === question.answer;
                  const isSelectedOption = option === selectedAnswer;

                  return (
                    <Button
                      key={option}
                      type="button"
                      variant={
                        questionAnswered
                          ? isCorrectOption
                            ? "secondary"
                            : isSelectedOption
                              ? "destructive"
                              : "outline"
                          : "outline"
                      }
                      className="h-auto w-full justify-start px-3 py-3 text-left whitespace-normal"
                      onClick={() => chooseAnswer(option)}
                      disabled={questionAnswered}
                    >
                      {option}
                    </Button>
                  );
                })}
              </div>

              {questionAnswered ? (
                <p
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs",
                    selectedAnswerCorrect
                      ? "border-primary/30 bg-primary/10 text-foreground"
                      : "border-destructive/30 bg-destructive/10 text-foreground",
                  )}
                >
                  {question.explanation}
                </p>
              ) : null}
            </>
          )}
        </CardContent>
        <CardFooter className="justify-between border-border/70 text-xs text-muted-foreground">
          <span>
            Question {Math.min(activeQuestionIndex + 1, book.quiz.length)} of {book.quiz.length}
          </span>
          {quizComplete ? null : (
            <Button type="button" onClick={moveToNextQuestion} disabled={!questionAnswered}>
              {activeQuestionIndex === book.quiz.length - 1 ? "Finish" : "Next"}
            </Button>
          )}
        </CardFooter>
      </Card>

      <Card className="animate-rise-in border border-border/70 bg-card/80 [animation-delay:180ms]">
        <CardHeader className="gap-2">
          <CardTitle className="text-base font-semibold">Word Puzzle</CardTitle>
          <CardDescription>Unscramble letters to complete each vocabulary word.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {wordGameComplete ? (
            <div className="flex flex-col gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
              <p className="text-sm font-medium">Word game complete.</p>
              <p className="text-sm text-muted-foreground">
                Your score: {wordScore} / {book.wordPuzzles.length}
              </p>
              <Button type="button" variant="outline" onClick={restartWordGame}>
                Play Word Game Again
              </Button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {puzzle.scrambled.split("").map((letter, index) => {
                  return (
                    <span
                      key={`${letter}-${index}`}
                      className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-sm font-semibold uppercase"
                    >
                      {letter}
                    </span>
                  );
                })}
              </div>

              <p className="text-xs text-muted-foreground">Clue: {puzzle.clue}</p>

              <form className="flex flex-col gap-2 sm:flex-row" onSubmit={handleWordSubmit}>
                <Input
                  value={guess}
                  onChange={(event) => setGuess(event.target.value)}
                  placeholder="Type your answer"
                  disabled={wordSolved}
                />
                <Button type="submit" disabled={wordSolved}>
                  Check
                </Button>
              </form>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowHint((currentValue) => !currentValue)}
                  disabled={wordSolved}
                >
                  {showHint ? "Hide Hint" : "Show Hint"}
                </Button>
                {showHint ? (
                  <span className="text-xs text-muted-foreground">
                    Hint: starts with "{puzzle.answer.charAt(0)}" and has {puzzle.answer.length} letters.
                  </span>
                ) : null}
              </div>

              {wordFeedback ? (
                <p
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs",
                    wordFeedback.tone === "success"
                      ? "border-primary/30 bg-primary/10"
                      : "border-destructive/30 bg-destructive/10",
                  )}
                >
                  {wordFeedback.text}
                </p>
              ) : null}
            </>
          )}
        </CardContent>
        <CardFooter className="justify-between border-border/70 text-xs text-muted-foreground">
          <span>
            Puzzle {Math.min(activePuzzleIndex + 1, book.wordPuzzles.length)} of {book.wordPuzzles.length}
          </span>
          {wordGameComplete ? null : (
            <Button type="button" onClick={moveToNextPuzzle} disabled={!wordSolved}>
              {activePuzzleIndex === book.wordPuzzles.length - 1 ? "Finish" : "Next"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
