"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  DEFAULT_SELLER_PRODUCT_CATEGORY,
  DEFAULT_SELLER_PRODUCT_STATUS,
  parseSellerProductCategoryFilter,
  parseSellerProductStatusFilter,
  SELLER_PRODUCT_CATEGORY_OPTIONS,
} from "./product-utils";
import { ProductsStatusFilter } from "./products-status-filter";

const SEARCH_DEBOUNCE_MS = 350;

type FilterUpdates = {
  search?: string;
  category?: string;
};

export function ProductsFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchParam = searchParams.get("search") ?? "";
  const categoryParam = parseSellerProductCategoryFilter(
    searchParams.get("category"),
  );
  const statusParam = parseSellerProductStatusFilter(
    searchParams.get("status"),
  );

  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [categoryFilter, setCategoryFilter] = useState(categoryParam);
  const [lastUrlFilters, setLastUrlFilters] = useState({
    search: searchParam,
    category: categoryParam,
  });

  // Keep local filter state in sync when the URL changes (back/forward or clear).
  if (
    lastUrlFilters.search !== searchParam ||
    lastUrlFilters.category !== categoryParam
  ) {
    setLastUrlFilters({
      search: searchParam,
      category: categoryParam,
    });

    if (lastUrlFilters.search !== searchParam) {
      setSearchQuery(searchParam);
    }

    if (lastUrlFilters.category !== categoryParam) {
      setCategoryFilter(categoryParam);
    }
  }

  const updateQueryParams = useCallback(
    (updates: FilterUpdates) => {
      const params = new URLSearchParams(searchParams.toString());

      // Changing any filter should return the user to the first page.
      params.delete("page");

      if (updates.search !== undefined) {
        const search = updates.search.trim();
        if (search) {
          params.set("search", search);
        } else {
          params.delete("search");
        }
      }

      if (updates.category !== undefined) {
        if (updates.category === DEFAULT_SELLER_PRODUCT_CATEGORY) {
          params.delete("category");
        } else {
          params.set("category", updates.category);
        }
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    const trimmedSearch = searchQuery.trim();

    if (trimmedSearch === searchParam) {
      return;
    }

    const timeout = window.setTimeout(() => {
      updateQueryParams({ search: trimmedSearch });
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [searchQuery, searchParam, updateQueryParams]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    categoryFilter !== DEFAULT_SELLER_PRODUCT_CATEGORY ||
    statusParam !== DEFAULT_SELLER_PRODUCT_STATUS;

  function handleSearchChange(value: string) {
    setSearchQuery(value);
  }

  function handleClearSearch() {
    setSearchQuery("");
    updateQueryParams({ search: "" });
  }

  function handleCategoryChange(value: string | null) {
    const nextCategory = parseSellerProductCategoryFilter(value);
    setCategoryFilter(nextCategory);
    updateQueryParams({ category: nextCategory });
  }

  function handleClearFilters() {
    setSearchQuery("");
    setCategoryFilter(DEFAULT_SELLER_PRODUCT_CATEGORY);

    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");
    params.delete("category");
    params.delete("status");
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative w-full sm:max-w-md sm:flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={searchQuery}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Search by title, tag, or category..."
          aria-label="Search your products by title, tag, category, or product ID"
          className="h-9 pr-9 pl-8"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="Clear search"
            className="absolute top-1/2 right-1 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <Select
        items={SELLER_PRODUCT_CATEGORY_OPTIONS}
        value={categoryFilter}
        onValueChange={handleCategoryChange}
      >
        <SelectTrigger
          className="h-9 w-full sm:w-[240px]"
          aria-label="Filter products by category"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="min-w-[260px]">
          {SELLER_PRODUCT_CATEGORY_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <ProductsStatusFilter />

      {hasActiveFilters ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleClearFilters}
          className="cursor-pointer self-start text-muted-foreground hover:text-foreground sm:self-auto"
        >
          <X data-icon="inline-start" aria-hidden="true" />
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}
