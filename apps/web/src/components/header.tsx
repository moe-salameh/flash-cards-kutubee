"use client";
import { cn } from "@Kutubee-flash-cards/ui/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const pathname = usePathname();
  const links = [{ to: "/", label: "Book Library" }] as const;

  return (
    <header className="border-b border-border/50 bg-primary">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2 sm:px-6">
        <nav className="flex items-center gap-2">
          {links.map(({ to, label }) => {
            return (
              <Link
                key={to}
                href={to}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/90 transition-colors hover:bg-primary-foreground/18 hover:text-primary-foreground",
                  pathname === to && "bg-accent text-accent-foreground hover:bg-accent/90",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
