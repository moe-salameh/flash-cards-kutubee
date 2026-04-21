import type { Metadata } from "next";
import { Button } from "@Kutubee-flash-cards/ui/components/button";
import Link from "next/link";
import { notFound } from "next/navigation";

import BookChallenges from "@/components/book-challenges";
import { books, booksById } from "@/data/books";

type BookChallengesPageProps = {
  params: Promise<{
    bookId: string;
  }>;
};

export function generateStaticParams() {
  return books.map((book) => ({ bookId: book.id }));
}

export async function generateMetadata({ params }: BookChallengesPageProps): Promise<Metadata> {
  const { bookId } = await params;
  const book = booksById[bookId];

  if (!book) {
    return {
      title: "Book Challenges Not Found | Kutubee Flash Cards",
      description: "The selected book does not exist.",
    };
  }

  return {
    title: `${book.title} Challenges | Kutubee Flash Cards`,
    description: `Story questions and word puzzle games for ${book.title}.`,
  };
}

export default async function BookChallengesPage({ params }: BookChallengesPageProps) {
  const { bookId } = await params;
  const book = booksById[bookId];

  if (!book) {
    notFound();
  }

  return (
    <main className="relative overflow-x-clip pb-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-wave absolute -left-20 top-20 size-80 rounded-full bg-primary/12 blur-3xl" />
        <div className="animate-float-wave absolute -right-16 bottom-20 size-72 rounded-full bg-accent/16 blur-3xl [animation-delay:1.2s]" />
      </div>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/books/${book.id}`}
            className="w-fit text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to Flash Cards
          </Link>
          <Button render={<Link href="/" />} variant="outline">
            Book Library
          </Button>
        </div>

        <header className="animate-rise-in rounded-2xl border border-border/70 bg-card/80 p-6 backdrop-blur sm:p-8">
          <p className="mb-3 w-fit border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            Challenges Endpoint
          </p>
          <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
            {book.title} · Story Questions & Word Puzzle
          </h1>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            This page is dedicated to comprehension and vocabulary games only.
          </p>
        </header>

        <BookChallenges book={book} />
      </section>
    </main>
  );
}
