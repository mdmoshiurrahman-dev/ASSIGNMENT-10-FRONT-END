"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { ExploreSort as ExploreSortValue } from "./types";
import { useExploreQuery } from "./use-explore-query";

type ExploreSortProps = {
  value: ExploreSortValue;
};

const SORT_OPTIONS: { value: ExploreSortValue; label: string }[] = [
  { value: "recent", label: "Recently Added" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "best_selling", label: "Best Selling" },
];

const SORT_ITEMS = Object.fromEntries(
  SORT_OPTIONS.map((option) => [option.value, option.label]),
);

export function ExploreSort({ value }: ExploreSortProps) {
  const { setQuery } = useExploreQuery();

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs font-medium text-muted-foreground sm:inline">
        Sort by
      </span>
      <Select
        items={SORT_ITEMS}
        value={value}
        onValueChange={(next) => {
          const option = SORT_OPTIONS.find((item) => item.value === next);
          if (option) {
            setQuery({
              sort: option.value === "recent" ? null : option.value,
            });
          }
        }}
      >
        <SelectTrigger
          className="h-9 w-[190px]"
          aria-label="Sort products"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
