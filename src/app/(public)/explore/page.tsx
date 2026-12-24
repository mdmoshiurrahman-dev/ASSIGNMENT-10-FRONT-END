"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { DUMMY_PRODUCTS } from "@/components/(public)/explore/dummy-data";
import { ExploreActiveFilters } from "@/components/(public)/explore/explore-active-filters";
import { ExploreFilters } from "@/components/(public)/explore/explore-filters";
import { ExploreMobileFilters } from "@/components/(public)/explore/explore-mobile-filters";
import { ExplorePagination } from "@/components/(public)/explore/explore-pagination";
import { ExploreSearch } from "@/components/(public)/explore/explore-search";
import { ExploreSort } from "@/components/(public)/explore/explore-sort";
import { ProductGrid } from "@/components/(public)/explore/product-grid";
import type {
  ExploreSort as ExploreSortValue,
  ExploreState,
} from "@/components/(public)/explore/types";

const PAGE_SIZE = 12;

const DEFAULT_STATE: ExploreState = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  fileType: "",
  sort: "recent",
  page: 1,
};

const SORT_VALUES: ExploreSortValue[] = [
  "recent",
  "price_asc",
  "price_desc",
  "best_selling",
];

const CATEGORY_OPTIONS = Array.from(
  new Set(DUMMY_PRODUCTS.map((product) => product.category)),
).sort();

const FILE_TYPE_OPTIONS = Array.from(
  new Set(DUMMY_PRODUCTS.map((product) => product.fileType)),
).sort();

type SearchParamsReader = { get: (name: string) => string | null };

function readState(params: SearchParamsReader): ExploreState {
  const sortValue = params.get("sort") as ExploreSortValue | null;
  const pageValue = Number(params.get("page") ?? "1");

  return {
    search: params.get("search") ?? "",
    category: params.get("category") ?? "",
    minPrice: params.get("minPrice") ?? "",
    maxPrice: params.get("maxPrice") ?? "",
    rating: params.get("rating") ?? "",
    fileType: params.get("fileType") ?? "",
    sort:
      sortValue && SORT_VALUES.includes(sortValue) ? sortValue : "recent",
    page: Number.isFinite(pageValue) && pageValue > 0 ? Math.floor(pageValue) : 1,
  };
}

function buildQuery(state: ExploreState) {
  const params = new URLSearchParams();

  if (state.search.trim()) params.set("search", state.search.trim());
  if (state.category) params.set("category", state.category);
  if (state.minPrice) params.set("minPrice", state.minPrice);
  if (state.maxPrice) params.set("maxPrice", state.maxPrice);
  if (state.rating) params.set("rating", state.rating);
  if (state.fileType) params.set("fileType", state.fileType);
  if (state.sort !== "recent") params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));

  return params.toString();
}

function ExploreContent() {
  const searchParams = useSearchParams();
  const [state, setState] = useState<ExploreState>(() => readState(searchParams));
  const lastQueryRef = useRef(searchParams.toString());

  // Keep the current filters shareable in the URL.
  useEffect(() => {
    const query = buildQuery(state);
    lastQueryRef.current = query;

    if (window.location.search.slice(1) !== query) {
      window.history.replaceState(
        null,
        "",
        query ? `/explore?${query}` : "/explore",
      );
    }
  }, [state]);

  // Pick up external URL changes (back/forward, links to /explore).
  useEffect(() => {
    const query = searchParams.toString();
    if (query !== lastQueryRef.current) {
      lastQueryRef.current = query;
      setState(readState(searchParams));
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const query = state.search.trim().toLowerCase();
    const minPrice = state.minPrice === "" ? null : Number(state.minPrice);
    const maxPrice = state.maxPrice === "" ? null : Number(state.maxPrice);
    const minRating = state.rating === "" ? null : Number(state.rating);

    const results = DUMMY_PRODUCTS.filter((product) => {
      if (query) {
        const haystack = [
          product.title,
          product.shortDescription,
          product.fullDescription,
          product.sellerName,
          product.software,
          product.assetType,
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      if (state.category && product.category !== state.category) return false;
      if (
        minPrice !== null &&
        Number.isFinite(minPrice) &&
        product.effectivePrice < minPrice
      ) {
        return false;
      }
      if (
        maxPrice !== null &&
        Number.isFinite(maxPrice) &&
        product.effectivePrice > maxPrice
      ) {
        return false;
      }
      if (
        minRating !== null &&
        Number.isFinite(minRating) &&
        product.averageRating < minRating
      ) {
        return false;
      }
      if (state.fileType && product.fileType !== state.fileType) return false;

      return true;
    });

    switch (state.sort) {
      case "price_asc":
        return results.sort(
          (a, b) =>
            a.effectivePrice - b.effectivePrice ||
            a.title.localeCompare(b.title),
        );
      case "price_desc":
        return results.sort(
          (a, b) =>
            b.effectivePrice - a.effectivePrice ||
            a.title.localeCompare(b.title),
        );
      case "best_selling":
        return results.sort(
          (a, b) =>
            b.totalSales - a.totalSales ||
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
      case "recent":
      default:
        return results.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
    }
  }, [state]);

  const totalCount = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(state.page, totalPages);
  const pageProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const filterValues = {
    category: state.category,
    minPrice: state.minPrice,
    maxPrice: state.maxPrice,
    rating: state.rating,
    fileType: state.fileType,
  };

  const activeFilterCount = [
    state.category,
    state.minPrice || state.maxPrice,
    state.rating,
    state.fileType,
  ].filter(Boolean).length;

  const hasActiveFilters = Boolean(
    state.search.trim() || activeFilterCount,
  );

  const firstItem =
    totalCount === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(currentPage * PAGE_SIZE, totalCount);

  function updateFilters(patch: Partial<ExploreState>) {
    setState((previous) => ({ ...previous, ...patch, page: 1 }));
  }

  function clearFilters() {
    setState((previous) => ({ ...DEFAULT_STATE, sort: previous.sort }));
  }

  function changePage(page: number) {
    setState((previous) => ({ ...previous, page }));
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          Discover
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Explore Products
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Browse approved digital assets from verified creators — templates, UI
          kits, graphics, e-books, and more.
        </p>
        <div className="mt-5 max-w-2xl">
          <ExploreSearch
            value={state.search}
            onChange={(search) => updateFilters({ search })}
          />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <div className="hidden lg:block">
          <ExploreFilters
            filters={filterValues}
            categories={CATEGORY_OPTIONS}
            fileTypes={FILE_TYPE_OPTIONS}
            hasActiveFilters={hasActiveFilters}
            onChange={updateFilters}
            onClear={clearFilters}
          />
        </div>

        <section aria-label="Product results" className="min-w-0">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {totalCount === 0
                ? "No products found"
                : `Showing ${firstItem}–${lastItem} of ${totalCount} products`}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <ExploreMobileFilters
                filters={filterValues}
                categories={CATEGORY_OPTIONS}
                fileTypes={FILE_TYPE_OPTIONS}
                activeCount={activeFilterCount}
                resultCount={totalCount}
                hasActiveFilters={hasActiveFilters}
                onChange={updateFilters}
                onClear={clearFilters}
              />
              <ExploreSort
                value={state.sort}
                onChange={(sort) => updateFilters({ sort })}
              />
            </div>
          </div>

          <ExploreActiveFilters
            filters={{ search: state.search, ...filterValues }}
            onChange={updateFilters}
            onClear={clearFilters}
          />

          <ProductGrid
            products={pageProducts}
            onClearFilters={clearFilters}
          />

          <ExplorePagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={changePage}
          />
        </section>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="h-9 w-64 animate-pulse rounded-lg bg-muted" />
          <div className="mt-5 h-11 max-w-2xl animate-pulse rounded-xl bg-muted" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
            <div className="h-80 animate-pulse rounded-xl bg-muted" />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl bg-muted"
                />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
