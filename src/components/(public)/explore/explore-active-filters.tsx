"use client";

import { X } from "lucide-react";

import type { ExploreState } from "./types";
import { useExploreQuery } from "./use-explore-query";

type ExploreActiveFiltersProps = {
  filters: Pick<
    ExploreState,
    "search" | "category" | "minPrice" | "maxPrice" | "rating" | "fileType"
  >;
};

export function ExploreActiveFilters({ filters }: ExploreActiveFiltersProps) {
  const { setQuery: onChange, clearFilters: onClear } = useExploreQuery();
  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.search.trim()) {
    chips.push({
      key: "search",
      label: `Search: "${filters.search.trim()}"`,
      onRemove: () => onChange({ search: "" }),
    });
  }

  if (filters.category) {
    chips.push({
      key: "category",
      label: filters.category,
      onRemove: () => onChange({ category: "" }),
    });
  }

  if (filters.minPrice || filters.maxPrice) {
    const label =
      filters.minPrice && filters.maxPrice
        ? `৳${filters.minPrice} – ৳${filters.maxPrice}`
        : filters.minPrice
          ? `From ৳${filters.minPrice}`
          : `Up to ৳${filters.maxPrice}`;

    chips.push({
      key: "price",
      label,
      onRemove: () => onChange({ minPrice: "", maxPrice: "" }),
    });
  }

  if (filters.rating) {
    chips.push({
      key: "rating",
      label: `${filters.rating}★ & up`,
      onRemove: () => onChange({ rating: "" }),
    });
  }

  if (filters.fileType) {
    chips.push({
      key: "fileType",
      label: filters.fileType,
      onRemove: () => onChange({ fileType: "" }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Remove ${chip.label} filter`}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-muted"
        >
          {chip.label}
          <X className="size-3" aria-hidden="true" />
        </button>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="px-1 text-xs font-medium text-primary hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
