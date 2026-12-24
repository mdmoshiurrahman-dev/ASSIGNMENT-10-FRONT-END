"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ExploreActiveFilters } from "@/components/(public)/explore/explore-active-filters";
import { ExploreFilters } from "@/components/(public)/explore/explore-filters";
import { ExploreMobileFilters } from "@/components/(public)/explore/explore-mobile-filters";
import { ExplorePagination } from "@/components/(public)/explore/explore-pagination";
import { ExploreSearch } from "@/components/(public)/explore/explore-search";
import { ExploreSort } from "@/components/(public)/explore/explore-sort";
import { ProductGrid } from "@/components/(public)/explore/product-grid";
import type {
  ExploreProduct,
  ExploreProductsMeta,
  ExploreProductsResponse,
  ExploreSort as ExploreSortValue,
  ExploreState,
} from "@/components/(public)/explore/types";
import { PRODUCT_CATEGORIES } from "@/components/dashboard/seller/const_data/product-categories";
import { DEFAULT_STATE, FILE_TYPE_OPTIONS, PAGE_SIZE, SORT_VALUES } from "@/components/(public)/explore/const_data";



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

function buildApiQuery(state: ExploreState) {
  const params = new URLSearchParams();

  if (state.search.trim()) params.set("search", state.search.trim());
  if (state.category) params.set("category", state.category);
  if (state.minPrice) params.set("minPrice", state.minPrice);
  if (state.maxPrice) params.set("maxPrice", state.maxPrice);
  if (state.fileType) params.set("fileType", state.fileType);
  if (state.sort !== "recent") params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));

  return params.toString();
}

function ExploreContent() {
  const searchParams = useSearchParams();
  const [state, setState] = useState<ExploreState>(() => readState(searchParams));
  const lastQueryRef = useRef(searchParams.toString());
  const [products, setProducts] = useState<ExploreProduct[]>([]);
  const [meta, setMeta] = useState<ExploreProductsMeta>({
    totalCount: 0,
    currentPage: 1,
    totalPages: 0,
    pageSize: PAGE_SIZE,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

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

  useEffect(() => {
    const controller = new AbortController();
    const query = buildApiQuery(state);
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/products${
      query ? `?${query}` : ""
    }`;

    setIsLoading(true);
    setError("");

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json() as Promise<ExploreProductsResponse>;
      })
      .then((response) => {
        setProducts(response.data);
        setMeta(response.meta);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setProducts([]);
        setMeta({
          totalCount: 0,
          currentPage: 1,
          totalPages: 0,
          pageSize: PAGE_SIZE,
        });
        setError("Failed to load products. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [state]);

  const totalCount = meta.totalCount;
  const totalPages = meta.totalPages;
  const currentPage = meta.currentPage;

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
    totalCount === 0 ? 0 : (currentPage - 1) * meta.pageSize + 1;
  const lastItem = Math.min(currentPage * meta.pageSize, totalCount);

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
            categories={[...PRODUCT_CATEGORIES]}
            fileTypes={FILE_TYPE_OPTIONS}
            hasActiveFilters={hasActiveFilters}
            onChange={updateFilters}
            onClear={clearFilters}
          />
        </div>

        <section aria-label="Product results" className="min-w-0">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {isLoading
                ? "Loading products..."
                : totalCount === 0
                  ? "No products found"
                  : `Showing ${firstItem}–${lastItem} of ${totalCount} products`}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <ExploreMobileFilters
                filters={filterValues}
                categories={[...PRODUCT_CATEGORIES]}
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

          {error ? (
            <div className="rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center text-sm text-muted-foreground">
              {error}
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl bg-muted"
                />
              ))}
            </div>
          ) : (
            <>
              <ProductGrid
                products={products}
                onClearFilters={clearFilters}
              />
              <ExplorePagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={changePage}
              />
            </>
          )}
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
