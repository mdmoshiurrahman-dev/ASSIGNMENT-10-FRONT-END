import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  buildStoreUpdateReviewHref,
  parsePage,
  parseStoreUpdateReviewStatus,
  StoreUpdateReviewSearch,
  StoreUpdateReviewTableSection,
  StoreUpdateReviewTableSkeleton,
  StoreUpdateReviewTabs,
  type AdminStoreUpdateRequestsFetchResult,
  type AdminStoreUpdateRequestsResponse,
} from "@/components/dashboard/admin/store-update-review";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type AdminStoreUpdateReviewPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function AdminStoreUpdateReviewPage({
  searchParams,
}: AdminStoreUpdateReviewPageProps) {
  const params = await searchParams;
  const search = getQueryValue(params.search).trim();
  const status = parseStoreUpdateReviewStatus(getQueryValue(params.status));
  const page = parsePage(getQueryValue(params.page));

  async function getRequests(): Promise<AdminStoreUpdateRequestsFetchResult> {
    const query = new URLSearchParams();

    if (search) {
      query.set("search", search);
    }
    query.set("status", status);
    if (page > 1) {
      query.set("page", String(page));
    }

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/store-update-requests${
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
          message:
            errorData?.message || "Failed to load store update requests.",
        };
      }

      const json = (await res.json().catch(() => null)) as
        | AdminStoreUpdateRequestsResponse
        | null;
      if (!json?.success || !Array.isArray(json.data) || !json.meta) {
        return {
          status: "error",
          message: json?.message || "Failed to load store update requests.",
        };
      }

      return {
        status: "ok",
        requests: json.data,
        meta: json.meta,
      };
    } catch (error) {
      console.error("Failed to fetch store update requests:", error);
      return {
        status: "error",
        message: "Failed to load store update requests. Please try again.",
      };
    }
  }

  const filterKey = `${search}|${status}|${page}`;
  const clearSearchHref = buildStoreUpdateReviewHref({ status });

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Store Update Review
        </h1>
        <p className="text-sm text-muted-foreground">
          Review pending store updates in the order they were submitted and
          revisit rejected requests.
        </p>
      </header>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <StoreUpdateReviewTabs activeStatus={status} search={search} />
        <Suspense
          fallback={
            <div className="h-9 w-full rounded-lg bg-muted lg:max-w-sm" />
          }
        >
          <StoreUpdateReviewSearch />
        </Suspense>
      </div>

      <Suspense
        key={filterKey}
        fallback={<StoreUpdateReviewTableSkeleton />}
      >
        <StoreUpdateReviewTableSection
          getRequests={getRequests}
          status={status}
          search={search}
          clearSearchHref={clearSearchHref}
        />
      </Suspense>
    </div>
  );
}
