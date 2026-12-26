"use client";

import { useRouter } from "next/navigation";
import {
  ArrowUpDown,
  CalendarArrowDown,
  Search,
  X,
} from "lucide-react";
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
  buildPurchasesHref,
  PURCHASE_DATE_SORT_OPTIONS,
  PURCHASE_PRICE_SORT_OPTIONS,
} from "./purchase-utils";
import type {
  PurchaseDateSort,
  PurchasePriceSort,
  PurchaseSort,
} from "./types";

const SEARCH_DEBOUNCE_MS = 350;

type MyPurchasesToolbarProps = {
  q: string;
  sort: PurchaseSort;
  basePath: string;
};

export function MyPurchasesToolbar({
  q,
  sort,
  basePath,
}: MyPurchasesToolbarProps) {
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
        buildPurchasesHref(basePath, {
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
      buildPurchasesHref(basePath, {
        q: "",
        sort,
        page: 1,
      }),
      { scroll: false },
    );
  }

  function updateSort(nextSort: PurchaseSort) {
    router.replace(
      buildPurchasesHref(basePath, {
        q: searchQuery.trim(),
        sort: nextSort,
        page: 1,
      }),
      { scroll: false },
    );
  }

  function handleDateSortChange(value: PurchaseDateSort | null) {
    if (value) {
      updateSort({ ...sort, date: value });
    }
  }

  function handlePriceSortChange(value: PurchasePriceSort | null) {
    if (value) {
      updateSort({ ...sort, price: value });
    }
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
          placeholder="Search by title, category, or order ID..."
          aria-label="Search purchases by product title, category, or order ID"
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

      <div className="flex w-full flex-col gap-2 min-[420px]:flex-row sm:w-auto sm:shrink-0">
        <Select
          items={PURCHASE_DATE_SORT_OPTIONS}
          value={sort.date}
          onValueChange={handleDateSortChange}
        >
          <SelectTrigger
            className="w-full sm:w-[190px]"
            aria-label="Sort by date"
          >
            <CalendarArrowDown
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <SelectValue placeholder="Sort by date" />
          </SelectTrigger>
          <SelectContent>
            {PURCHASE_DATE_SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          items={PURCHASE_PRICE_SORT_OPTIONS}
          value={sort.price}
          onValueChange={handlePriceSortChange}
        >
          <SelectTrigger
            className="w-full sm:w-[190px]"
            aria-label="Sort by price"
          >
            <ArrowUpDown
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <SelectValue placeholder="Sort by price" />
          </SelectTrigger>
          <SelectContent>
            {PURCHASE_PRICE_SORT_OPTIONS.map((option) => (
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
