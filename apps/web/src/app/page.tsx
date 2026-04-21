import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@Kutubee-flash-cards/ui/components/card";
import Link from "next/link";

import { books } from "@/data/books";

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-wave absolute -left-20 top-10 size-72 rounded-full bg-primary/14 blur-3xl" />
        <div className="animate-float-wave absolute -right-16 top-36 size-72 rounded-full bg-accent/18 blur-3xl [animation-delay:1.2s]" />
      </div>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:py-12">
        <header className="animate-rise-in flex flex-col gap-4 rounded-2xl border border-border/70 bg-card/80 p-6 backdrop-blur sm:p-8">
          <p className="w-fit border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            Kutubee Story Arcade
          </p>
          <h1 className="max-w-3xl text-balance text-3xl font-semibold leading-tight sm:text-5xl">
            Choose a children book and jump into flash cards, story questions, and word puzzles.
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Start by picking one title. Inside each book, kids can flip learning cards, answer quiz
            questions, and solve vocabulary challenges.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {books.map((book, index) => {
            return (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="group animate-rise-in focus-visible:outline-none"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <Card className="h-full border border-border/70 bg-card/85 transition-transform duration-300 group-hover:-translate-y-1 group-hover:ring-1 group-hover:ring-primary/40">
                  <div className={`h-20 w-full bg-linear-to-r ${book.coverGradient}`} />
                  <CardHeader className="gap-2">
                    <CardTitle className="text-lg font-semibold">{book.title}</CardTitle>
                    <CardDescription>
                      {book.author} · {book.ageRange}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{book.summary}</p>
                  </CardContent>
                  <CardFooter className="mt-auto justify-between border-border/70 text-xs text-muted-foreground">
                    <span>{book.flashCards.length} flash cards</span>
                    <span>{book.quiz.length} quiz questions</span>
                    <span>{book.wordPuzzles.length} word puzzles</span>
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
