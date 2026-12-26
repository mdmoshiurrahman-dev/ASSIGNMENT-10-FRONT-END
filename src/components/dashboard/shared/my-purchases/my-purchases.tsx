import { SearchX, ShoppingBag } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

import { MyPurchasesPagination } from "./my-purchases-pagination";
import { MyPurchasesTable } from "./my-purchases-table";
import { MyPurchasesToolbar } from "./my-purchases-toolbar";
import {
  parsePurchaseDateSort,
  parsePurchasePage,
  parsePurchasePriceSort,
  PURCHASES_PAGE_SIZE,
} from "./purchase-utils";
import type { MyPurchasesResult, PurchaseItem } from "./types";

export type MyPurchasesProps = {
  searchParams: Promise<Record<string, string | undefined>>;
  basePath: string;
};

type MyPurchasesApiResponse = {
  success?: boolean;
  message?: string;
  data?: {
    items?: PurchaseItem[];
    meta?: MyPurchasesResult["meta"];
  };
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export async function MyPurchases({
  searchParams,
  basePath,
}: MyPurchasesProps) {
  const params = await searchParams;
  const q = getQueryValue(params.q).trim();
  const dateSort = parsePurchaseDateSort(getQueryValue(params.sort));
  const priceSort = parsePurchasePriceSort(getQueryValue(params.price));
  const sort = { date: dateSort, price: priceSort };
  const page = parsePurchasePage(getQueryValue(params.page));

  const token = await getJwtInServer();
  const apiParams = new URLSearchParams();

  if (q) {
    apiParams.set("q", q);
  }

  apiParams.set("sort", dateSort);
  apiParams.set("page", String(page));

  if (priceSort) {
    apiParams.set("price", priceSort);
  }

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders/my?${apiParams.toString()}`;
  const res = await fetcher(url, token, "GET", undefined, "no-store");
  const json = (await res.json().catch(() => null)) as
    | MyPurchasesApiResponse
    | null;

  if (!res.ok || !json?.success || !json.data) {
    console.log(json?.message)
   return []
  }

  const items: PurchaseItem[] = (json.data.items ?? [])

  const meta = json.data.meta ?? {
    totalCount: 0,
    currentPage: 1,
    totalPages: 0,
    pageSize: PURCHASES_PAGE_SIZE,
  };

 

  return (
    <div className="flex flex-col gap-4">
      <MyPurchasesToolbar q={q} sort={sort} basePath={basePath} />

      {items.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <SearchX className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-semibold">No purchases found</h2>
              <p className="max-w-sm text-sm break-words text-muted-foreground">
                No paid purchases matched. if here something is wrong please contract us
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <MyPurchasesTable purchases={items} basePath={basePath} />
          <MyPurchasesPagination
            meta={meta}
            q={q}
            sort={sort}
            basePath={basePath}
          />
        </>
      )}
    </div>
  );
}
