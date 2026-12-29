import Link from "next/link";
import { SearchX } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

import { SalesError } from "./sales-error";
import { SalesPagination } from "./sales-pagination";
import { SalesTable } from "./sales-table";
import { SalesToolbar } from "./sales-toolbar";
import { parseSalePage, parseSaleSort } from "./sales-utils";
import type {
  SaleSort,
  SellerSalesFetchResult,
  SellerSalesResponse,
} from "./types";

export const SELLER_SALES_BASE_PATH = "/dashboard/seller/sales";

export type SellerSalesProps = {
  searchParams: Promise<Record<string, string | undefined>>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

async function getSellerSales({
  q,
  sort,
  page,
}: {
  q: string;
  sort: SaleSort;
  page: number;
}): Promise<SellerSalesFetchResult> {
  const query = new URLSearchParams();

  if (q) {
    query.set("q", q);
  }

  query.set("sort", sort);
  query.set("page", String(page));

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders/seller/sales?${query.toString()}`;

  try {
    const token = await getJwtInServer();

    if (!token) {
      return {
        status: "error",
        message: "Your session has expired. Please log in again.",
      };
    }

    const res = await fetcher(url, token, "GET", undefined, "no-store");
    const json = (await res.json().catch(() => null)) as
      | SellerSalesResponse
      | null;

    if (
      !res.ok ||
      !json?.success ||
      !json.data ||
      !Array.isArray(json.data.items) ||
      !json.data.meta
    ) {
      return {
        status: "error",
        message: json?.message || "Failed to load sales.",
      };
    }

    return {
      status: "ok",
      items: json.data.items,
      meta: json.data.meta,
    };
  } catch (error) {
    console.error("Failed to fetch seller sales:", error);
    return {
      status: "error",
      message: "Failed to load sales. Please try again.",
    };
  }
}

export async function SellerSales({ searchParams }: SellerSalesProps) {
  const params = await searchParams;
  const q = getQueryValue(params.q).trim();
  const sort = parseSaleSort(getQueryValue(params.sort));
  const page = parseSalePage(getQueryValue(params.page));

  const result = await getSellerSales({ q, sort, page });

  return (
    <div className="flex flex-col gap-4">
      <SalesToolbar q={q} sort={sort} basePath={SELLER_SALES_BASE_PATH} />

      {result.status === "error" ? (
        <SalesError message={result.message} />
      ) : result.items.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <SearchX className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-semibold">No sales found</h2>
              <p className="max-w-sm text-sm break-words text-muted-foreground">
                {q
                  ? `No paid sales matched order ID "${q}". Try a different order ID.`
                  : "Paid sales will appear here once a customer buys one of your products."}
              </p>
            </div>
            {q ? (
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={<Link href={SELLER_SALES_BASE_PATH} />}
              >
                Clear search
              </Button>
            ) : null}
          </CardContent>
        </Card>
      ) : (
        <>
          <SalesTable sales={result.items} basePath={SELLER_SALES_BASE_PATH} />
          <SalesPagination
            meta={result.meta}
            q={q}
            sort={sort}
            basePath={SELLER_SALES_BASE_PATH}
          />
        </>
      )}
    </div>
  );
}
