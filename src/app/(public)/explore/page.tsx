import Link from "next/link";
import { Search } from "lucide-react";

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
import {
  FILE_TYPE_OPTIONS,
  PAGE_SIZE,
  SORT_VALUES,
} from "@/components/(public)/explore/const_data";
import { Button } from "@/components/ui/button";

type RawSearchParams = Record<string, string | string[] | undefined>;

type ExplorePageProps = {
  searchParams: Promise<RawSearchParams>;
};

type ExploreProductsResult =
  | {
      status: "ok";
      products: ExploreProduct[];
      meta: ExploreProductsMeta;
    }
  | { status: "error"; message: string };

const EMPTY_META: ExploreProductsMeta = {
  totalCount: 0,
  currentPage: 1,
  totalPages: 0,
  pageSize: PAGE_SIZE,
};

function getParam(params: RawSearchParams, key: string) {
  const value = params[key];
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function readState(params: RawSearchParams): ExploreState {
  const sort = getParam(params, "sort") as ExploreSortValue;
  const page = Number(getParam(params, "page") || "1");

  return {
    search: getParam(params, "search"),
    category: getParam(params, "category"),
    minPrice: getParam(params, "minPrice"),
    maxPrice: getParam(params, "maxPrice"),
    rating: getParam(params, "rating"),
    fileType: getParam(params, "fileType"),
    sort: SORT_VALUES.includes(sort) ? sort : "recent",
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
}

function buildApiQuery(state: ExploreState) {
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

async function getExploreProducts(
  state: ExploreState,
): Promise<ExploreProductsResult> {
  const query = buildApiQuery(state);
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/products${
    query ? `?${query}` : ""
  }`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      console.log("product data fetch failed: ");
      return {
        status: "ok",
        products: [],
        meta: EMPTY_META,
      };
    }

    const json = (await res.json()) as ExploreProductsResponse;
    if (!json?.success || !Array.isArray(json.data) || !json.meta) {
      console.log("invalid product response");
      return {
        status: "ok",
        products: [],
        meta: EMPTY_META,
      };
    }

    return {
      status: "ok",
      products: json.data,
      meta: json.meta,
    };
  } catch (error) {
    console.error("Failed to load products:", error);
    return {
      status: "error",
      message: "Failed to load products. Please try again.",
    };
  }
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const state = readState(params);
  const result = await getExploreProducts(state);

  const products = result.status === "ok" ? result.products : [];
  const meta = result.status === "ok" ? result.meta : EMPTY_META;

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

  const hasActiveFilters = Boolean(state.search.trim() || activeFilterCount);

  const firstItem =
    totalCount === 0 ? 0 : (currentPage - 1) * meta.pageSize + 1;
  const lastItem = Math.min(currentPage * meta.pageSize, totalCount);

  const clearFiltersHref =
    state.sort === "recent"
      ? "/explore"
      : `/explore?sort=${encodeURIComponent(state.sort)}`;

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
          <ExploreSearch value={state.search} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <div className="hidden lg:block">
          <ExploreFilters
            filters={filterValues}
            categories={[...PRODUCT_CATEGORIES]}
            fileTypes={FILE_TYPE_OPTIONS}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <section aria-label="Product results" className="min-w-0">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {result.status === "error"
                ? "Failed to load products"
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
              />
              <ExploreSort value={state.sort} />
            </div>
          </div>

          <ExploreActiveFilters
            filters={{ search: state.search, ...filterValues }}
          />

          {result.status === "error" ? (
            <div className="rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center text-sm text-muted-foreground">
              {result.message}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center">
              <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Search className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-semibold">No products found</h2>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Try adjusting your search or filters to find more digital
                assets.
              </p>
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<Link href={clearFiltersHref} />}
                className="mt-5"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <ProductGrid products={products} />
              <ExplorePagination page={currentPage} totalPages={totalPages} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
