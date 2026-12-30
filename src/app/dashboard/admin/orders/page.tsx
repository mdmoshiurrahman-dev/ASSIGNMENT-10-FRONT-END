import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  DEFAULT_ORDER_STATUS_FILTER,
  OrdersEmptyState,
  OrdersFilters,
  OrdersPagination,
  OrdersStats,
  OrdersTable,
  parseOrderStatusFilter,
  parsePage,
  type AdminOrdersFetchResult,
  type AdminOrdersResponse,
} from "@/components/dashboard/admin/orders";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type AdminOrdersPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function AdminOrdersPage({
  searchParams,
}: AdminOrdersPageProps) {
  const params = await searchParams;
  const search = getQueryValue(params.search).trim();
  const status = parseOrderStatusFilter(getQueryValue(params.status));
  const page = parsePage(getQueryValue(params.page));

  async function getOrders(): Promise<AdminOrdersFetchResult> {
    const query = new URLSearchParams();

    if (search) {
      query.set("search", search);
    }
    if (status !== DEFAULT_ORDER_STATUS_FILTER) {
      query.set("status", status);
    }
    if (page > 1) {
      query.set("page", String(page));
    }

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/orders${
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
          message: errorData?.message || "Failed to load orders.",
        };
      }

      const json = (await res.json().catch(() => null)) as
        | AdminOrdersResponse
        | null;

      if (
        !json?.success ||
        !Array.isArray(json.data) ||
        !json.meta ||
        !json.stats
      ) {
        return {
          status: "error",
          message: json?.message || "Failed to load orders.",
        };
      }

      return {
        status: "ok",
        orders: json.data,
        meta: json.meta,
        stats: json.stats,
      };
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      return {
        status: "error",
        message: "Failed to load orders. Please try again.",
      };
    }
  }

  const result = await getOrders();
  const hasActiveFilters =
    Boolean(search) || status !== DEFAULT_ORDER_STATUS_FILTER;

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
        <p className="text-sm text-muted-foreground">
          Search orders, filter by payment status, and monitor transactions.
        </p>
      </header>

      {result.status === "ok" ? <OrdersStats stats={result.stats} /> : null}

      <Suspense fallback={<div className="h-8" />}>
        <OrdersFilters />
      </Suspense>

      {result.status === "error" ? (
        <OrdersEmptyState
          title="Couldn't load orders"
          description={result.message}
        />
      ) : result.orders.length === 0 ? (
        <OrdersEmptyState showClearFilters={hasActiveFilters} />
      ) : (
        <>
          <OrdersTable orders={result.orders} />
          <Suspense fallback={null}>
            <OrdersPagination
              currentPage={result.meta.currentPage}
              totalPages={result.meta.totalPages}
              totalCount={result.meta.totalCount}
              pageSize={result.meta.pageSize}
            />
          </Suspense>
        </>
      )}
    </div>
  );
}
