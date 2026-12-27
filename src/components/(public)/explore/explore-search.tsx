"use client";

import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";

import { useExploreQuery } from "./use-explore-query";

const SEARCH_DEBOUNCE_MS = 350;

type ExploreSearchProps = {
  value: string;
};

export function ExploreSearch({ value }: ExploreSearchProps) {
  const { setQuery: updateQuery } = useExploreQuery();
  const [query, setQuery] = useState(value);
  const [lastUrlValue, setLastUrlValue] = useState(value);

  // Keep the input in sync when the URL changes externally (clear chip, back/forward).
  if (lastUrlValue !== value) {
    setLastUrlValue(value);

    if (query.trim() !== value.trim()) {
      setQuery(value);
    }
  }

  useEffect(() => {
    const trimmed = query.trim();

    if (trimmed === value.trim()) return;

    const timeout = window.setTimeout(() => {
      updateQuery({ search: trimmed });
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [query, value, updateQuery]);

  function handleClear() {
    setQuery("");
    updateQuery({ search: null });
  }

  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products, tags, sellers, software..."
        aria-label="Search products"
        className="h-11 rounded-xl bg-card pr-10 pl-10 text-sm shadow-sm"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
