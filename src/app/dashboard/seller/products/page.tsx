import Link from "next/link";
import { Suspense } from "react";
import { Plus } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  DEFAULT_SELLER_PRODUCT_CATEGORY,
  DEFAULT_SELLER_PRODUCT_STATUS,
  parsePage,
  parseSellerProductCategoryFilter,
  parseSellerProductStatusFilter,
  ProductsFilters,
  ProductsTableSection,
  ProductsTableSkeleton,
  type SellerProductsFetchResult,
  type SellerProductsResponse,
} from "@/components/dashboard/seller/products";
import { Button } from "@/components/ui/button";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type SellerProductsPageProps = {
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

export default async function SellerProductsPage({
  searchParams,
}: SellerProductsPageProps) {
  const params = await searchParams;

  const search = getQueryValue(params.search).trim();
  const status = parseSellerProductStatusFilter(getQueryValue(params.status));
  const category = parseSellerProductCategoryFilter(
    getQueryValue(params.category),
  );
  const page = parsePage(getQueryValue(params.page));

  async function getProducts(): Promise<SellerProductsFetchResult> {
    const query = new URLSearchParams();

    if (search) {
      query.set("search", search);
    }
    query.set("status", status);
    if (category !== DEFAULT_SELLER_PRODUCT_CATEGORY) {
      query.set("category", category);
    }
    if (page > 1) {
      query.set("page", String(page));
    }

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products${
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
        | SellerProductsResponse
        | null;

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
      console.error("Failed to fetch seller products:", error);
      return {
        status: "error",
        message: "Failed to load products. Please try again.",
      };
    }
  }

  const filterKey = `${search}|${status}|${category}|${page}`;
  const hasActiveFilters =
    Boolean(search) ||
    status !== DEFAULT_SELLER_PRODUCT_STATUS ||
    category !== DEFAULT_SELLER_PRODUCT_CATEGORY;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold tracking-tight md:text-2xl">
            My Products
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your listings, track approval status, and review Admin
            feedback.
          </p>
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/dashboard/seller/create" />}
          className="h-9 cursor-pointer self-start px-4 sm:self-auto"
        >
          <Plus data-icon="inline-start" aria-hidden="true" />
          Add Product
        </Button>
      </header>

      <Suspense fallback={<div className="h-9" />}>
        <ProductsFilters />
      </Suspense>

      <Suspense key={filterKey} fallback={<ProductsTableSkeleton />}>
        <ProductsTableSection
          getProducts={getProducts}
          hasActiveFilters={hasActiveFilters}
        />
      </Suspense>
    </div>
  );
}
