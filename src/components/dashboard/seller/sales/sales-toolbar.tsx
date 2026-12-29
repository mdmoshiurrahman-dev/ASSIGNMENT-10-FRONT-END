"use client";

import { useRouter } from "next/navigation";
import { CalendarArrowDown, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  buildSalesHref,
  SALE_SORT_OPTIONS,
} from "./sales-utils";
import type { SaleSort } from "./types";

const SEARCH_DEBOUNCE_MS = 350;

type SalesToolbarProps = {
  q: string;
  sort: SaleSort;
  basePath: string;
};

export function SalesToolbar({ q, sort, basePath }: SalesToolbarProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(q);
  const [previousQ, setPreviousQ] = useState(q);

  // Keep local input state in sync when the URL changes (back/forward or clear).
  if (previousQ !== q) {
    setPreviousQ(q);
    setSearchQuery(q);
  }

  useEffect(() => {
    const trimmedQuery = searchQuery.trim();

    if (trimmedQuery === q) {
      return;
    }

    const timeout = window.setTimeout(() => {
      router.replace(
        buildSalesHref(basePath, {
          q: trimmedQuery,
          sort,
          page: 1,
        }),
        { scroll: false },
      );
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [basePath, q, router, searchQuery, sort]);

  function handleSearchChange(value: string) {
    setSearchQuery(value);
  }

  function handleClearSearch() {
    setSearchQuery("");
    router.replace(
      buildSalesHref(basePath, {
        q: "",
        sort,
        page: 1,
      }),
      { scroll: false },
    );
  }

  function handleSortChange(value: SaleSort | null) {
    if (!value) {
      return;
    }

    router.replace(
      buildSalesHref(basePath, {
        q: searchQuery.trim(),
        sort: value,
        page: 1,
      }),
      { scroll: false },
    );
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="relative w-full sm:min-w-[200px] sm:max-w-md sm:flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={searchQuery}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Search by Order ID..."
          aria-label="Search sales by order ID"
          className="h-8 pr-9 pl-8"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="Clear search"
            className="absolute top-1/2 right-1 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="flex w-full shrink-0 flex-col gap-2 min-[420px]:flex-row sm:w-auto">
        <Select
          items={SALE_SORT_OPTIONS}
          value={sort}
          onValueChange={handleSortChange}
        >
          <SelectTrigger
            className="w-full sm:w-[190px]"
            aria-label="Sort sales by date"
          >
            <CalendarArrowDown
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <SelectValue placeholder="Sort by date" />
          </SelectTrigger>
          <SelectContent>
            {SALE_SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
