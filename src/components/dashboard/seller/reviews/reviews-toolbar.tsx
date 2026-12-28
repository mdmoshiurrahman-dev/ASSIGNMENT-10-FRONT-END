"use client";

import { useRouter } from "next/navigation";
import { CalendarArrowDown, Search, Star, X } from "lucide-react";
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
  buildReviewsHref,
  REVIEW_RATING_OPTIONS,
  REVIEW_SORT_OPTIONS,
} from "./reviews-utils";
import type { ReviewRatingFilter, ReviewSort } from "./types";

const SEARCH_DEBOUNCE_MS = 350;

type ReviewsToolbarProps = {
  q: string;
  rating: ReviewRatingFilter;
  sort: ReviewSort;
  basePath: string;
};

export function ReviewsToolbar({
  q,
  rating,
  sort,
  basePath,
}: ReviewsToolbarProps) {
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
        buildReviewsHref(basePath, {
          q: trimmedQuery,
          rating,
          sort,
          page: 1,
        }),
        { scroll: false },
      );
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [basePath, q, rating, router, searchQuery, sort]);

  function handleClearSearch() {
    setSearchQuery("");
    router.replace(
      buildReviewsHref(basePath, {
        q: "",
        rating,
        sort,
        page: 1,
      }),
      { scroll: false },
    );
  }

  function handleRatingChange(value: ReviewRatingFilter | null) {
    if (!value) {
      return;
    }

    router.replace(
      buildReviewsHref(basePath, {
        q: searchQuery.trim(),
        rating: value,
        sort,
        page: 1,
      }),
      { scroll: false },
    );
  }

  function handleSortChange(value: ReviewSort | null) {
    if (!value) {
      return;
    }

    router.replace(
      buildReviewsHref(basePath, {
        q: searchQuery.trim(),
        rating,
        sort: value,
        page: 1,
      }),
      { scroll: false },
    );
  }

  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
      <div className="relative w-full lg:max-w-md lg:flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by product or buyer..."
          aria-label="Search reviews by product or buyer"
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

      <div className="flex w-full flex-col gap-2 min-[420px]:flex-row min-[420px]:flex-wrap sm:w-auto">
        <Select
          items={REVIEW_RATING_OPTIONS}
          value={rating}
          onValueChange={handleRatingChange}
        >
          <SelectTrigger
            className="w-full sm:w-[150px]"
            aria-label="Filter reviews by rating"
          >
            <Star
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <SelectValue placeholder="All ratings" />
          </SelectTrigger>
          <SelectContent>
            {REVIEW_RATING_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          items={REVIEW_SORT_OPTIONS}
          value={sort}
          onValueChange={handleSortChange}
        >
          <SelectTrigger
            className="w-full sm:w-[170px]"
            aria-label="Sort reviews by date"
          >
            <CalendarArrowDown
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <SelectValue placeholder="Sort by date" />
          </SelectTrigger>
          <SelectContent>
            {REVIEW_SORT_OPTIONS.map((option) => (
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
