"use client";

import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { ExploreFilterFields } from "./explore-filters";
import type { ExploreState } from "./types";
import { useExploreQuery } from "./use-explore-query";

type ExploreMobileFiltersProps = {
  filters: Pick<
    ExploreState,
    "category" | "minPrice" | "maxPrice" | "rating" | "fileType"
  >;
  categories: string[];
  fileTypes: string[];
  activeCount: number;
  resultCount: number;
  hasActiveFilters: boolean;
};

export function ExploreMobileFilters({
  filters,
  categories,
  fileTypes,
  activeCount,
  resultCount,
  hasActiveFilters,
}: ExploreMobileFiltersProps) {
  const { setQuery, clearFilters } = useExploreQuery();

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9 lg:hidden"
          />
        }
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        Filters
        {activeCount > 0 && (
          <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
            {activeCount}
          </span>
        )}
      </SheetTrigger>

      <SheetContent side="right" className="gap-0">
        <SheetHeader className="pr-10">
          <SheetTitle className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-primary" aria-hidden="true" />
            Filters
          </SheetTitle>
          <SheetDescription>
            Refine products by category, price, rating, and file type.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <ExploreFilterFields
            filters={filters}
            categories={categories}
            fileTypes={fileTypes}
            onChange={(patch) => setQuery(patch)}
            idPrefix="mobile-filter"
          />
        </div>

        <SheetFooter className="border-t">
          <Button
            type="button"
            variant="outline"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            Clear filters
          </Button>
          <SheetClose render={<Button type="button" />}>
            Show {resultCount} {resultCount === 1 ? "product" : "products"}
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
