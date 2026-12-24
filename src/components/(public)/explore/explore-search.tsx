"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";

type ExploreSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ExploreSearch({ value, onChange }: ExploreSearchProps) {
  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products, tags, sellers, software..."
        aria-label="Search products"
        className="h-11 rounded-xl bg-card pr-10 pl-10 text-sm shadow-sm"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
