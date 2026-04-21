import type { Metadata } from "next";
import { Button } from "@Kutubee-flash-cards/ui/components/button";
import Link from "next/link";
import { notFound } from "next/navigation";

import BookFlashcards from "@/components/book-flashcards";
import { books, booksById } from "@/data/books";

type BookPageProps = {
  params: Promise<{
    bookId: string;
  }>;
};

export function generateStaticParams() {
  return books.map((book) => ({ bookId: book.id }));
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { bookId } = await params;
  const book = booksById[bookId];

  if (!book) {
    return {
      title: "Book Not Found | Kutubee Flash Cards",
      description: "The selected book does not exist.",
    };
  }

  return {
    title: `${book.title} | Kutubee Flash Cards`,
    description: book.summary,
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { bookId } = await params;
  const book = booksById[bookId];

  if (!book) {
    notFound();
  }

  return (
    <main className="relative overflow-x-clip pb-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-wave absolute -left-24 top-20 size-80 rounded-full bg-primary/12 blur-3xl" />
        <div className="animate-float-wave absolute -right-20 bottom-10 size-72 rounded-full bg-accent/16 blur-3xl [animation-delay:1.4s]" />
      </div>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:py-10">
        <Link
          href="/"
          className="w-fit text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to Book Library
        </Link>

        <header className="animate-rise-in rounded-2xl border border-border/70 bg-card/80 p-6 backdrop-blur sm:p-8">
          <p className="mb-3 w-fit border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            {book.ageRange}
          </p>
          <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">{book.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">By {book.author}</p>
          <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">{book.summary}</p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/70 p-4">
          <p className="text-sm text-muted-foreground">
            Looking for Story Questions and Word Puzzle? Open the dedicated challenges page.
          </p>
          <Button render={<Link href={`/books/${book.id}/challenges`} />}>Go to Challenges</Button>
        </div>

        <BookFlashcards book={book} />
      </section>
    </main>
  );
}
