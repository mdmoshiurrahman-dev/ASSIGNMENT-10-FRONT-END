"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";

export function HeroSearch() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const keyword = searchQuery.trim();

    router.push(
      keyword ? `/explore?search=${encodeURIComponent(keyword)}` : "/explore",
    );
  }

  return (
    <form
      role="search"
      onSubmit={handleSearchSubmit}
      className="mx-auto flex w-full max-w-2xl flex-col gap-4 sm:flex-row"
    >
      <div className="relative flex-1 overflow-hidden rounded-lg border border-border bg-background/80 backdrop-blur-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          enterKeyHint="search"
          placeholder="Search digital assets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg bg-transparent py-2.5 pr-4 pl-10 text-sm outline-none placeholder:text-muted-foreground"
          aria-label="Search digital assets"
        />
      </div>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground shadow-lg shadow-primary/10 transition-all hover:scale-[1.02] hover:bg-primary/90 active:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:hover:scale-100"
      >
        <span>Explore Products</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
