import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  DEFAULT_PRODUCT_CATEGORY_FILTER,
  parsePage,
  parseProductCategoryFilter,
  parseProductStatusFilter,
  ProductsFilters,
  ProductsStatusFilter,
  ProductsTableSection,
  ProductsTableSkeleton,
  type AdminProductsFetchResult,
  type AdminProductsResponse,
} from "@/components/dashboard/admin/products";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type AdminProductsPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    category?: string | string[];
    page?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function AdminProductsPage({
  searchParams,
}: AdminProductsPageProps) {
  const params = await searchParams;
  const search = getQueryValue(params.search).trim();
  const status = parseProductStatusFilter(getQueryValue(params.status));
  const category = parseProductCategoryFilter(getQueryValue(params.category));
  const page = parsePage(getQueryValue(params.page));

  async function getProducts(): Promise<AdminProductsFetchResult> {
    const query = new URLSearchParams();

    if (search) {
      query.set("search", search);
    }
    query.set("status", status);
    if (category !== DEFAULT_PRODUCT_CATEGORY_FILTER) {
      query.set("category", category);
    }
    if (page > 1) {
      query.set("page", String(page));
    }

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/products${
      queryString ? `?${queryString}` : ""
    }`;

    try {
      const token = await getJwtInServer();
      const res = await fetcher(url, token, "GET", undefined, "no-store");

      if (!res.ok) {
        const errorData = (await res.json().catch(() => null)) as
          | { message?: string }
          | null;

        return {
          status: "error",
          message: errorData?.message || "Failed to load products.",
        };
      }

      const json = (await res.json().catch(() => null)) as
        | AdminProductsResponse
        | null;
        console.log(json)
      if (!json?.success || !Array.isArray(json.data) || !json.meta) {
        return {
          status: "error",
          message: json?.message || "Failed to load products.",
        };
      }

      return {
        status: "ok",
        products: json.data,
        meta: json.meta,
      };
    } catch (error) {
      console.error("Failed to fetch products:", error);
      return {
        status: "error",
        message: "Failed to load products. Please try again.",
      };
    }
  }

  const filterKey = `${search}|${status}|${category}|${page}`;
  const hasActiveFilters =
    Boolean(search) || category !== DEFAULT_PRODUCT_CATEGORY_FILTER;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">
            Review Seller submissions and manage product visibility.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="h-8 w-full rounded-lg bg-muted sm:w-[148px]" />
          }
        >
          <ProductsStatusFilter />
        </Suspense>
      </header>

      <Suspense fallback={<div className="h-8" />}>
        <ProductsFilters />
      </Suspense>

      <Suspense key={filterKey} fallback={<ProductsTableSkeleton />}>
        <ProductsTableSection
          getProducts={getProducts}
          status={status}
          hasActiveFilters={hasActiveFilters}
        />
      </Suspense>
    </div>
  );
}
