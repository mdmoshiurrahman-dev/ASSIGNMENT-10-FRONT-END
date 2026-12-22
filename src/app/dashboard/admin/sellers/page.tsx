import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  ApplicationsFilters,
  ApplicationsTableSection,
  ApplicationsTableSkeleton,
  parseApplicationStatusFilter,
  parsePage,
  type AdminSellerApplicationsFetchResult,
  type AdminSellerApplicationsResponse,
} from "@/components/dashboard/admin/applications";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type AdminSellersPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function AdminSellersPage({
  searchParams,
}: AdminSellersPageProps) {
  const params = await searchParams;
  const search = getQueryValue(params.search).trim();
  const status = parseApplicationStatusFilter(getQueryValue(params.status));
  const page = parsePage(getQueryValue(params.page));

  async function getApplications(): Promise<AdminSellerApplicationsFetchResult> {
    const query = new URLSearchParams();

    if (search) {
      query.set("search", search);
    }
    query.set("status", status);
    if (page > 1) {
      query.set("page", String(page));
    }

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/seller-applications${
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
            errorData?.message || "Failed to load seller applications.",
        };
      }

      const json = (await res.json().catch(() => null)) as
        | AdminSellerApplicationsResponse
        | null;

      if (
        !json?.success ||
        !Array.isArray(json.data) ||
        !json.meta
      ) {
        return {
          status: "error",
          message: json?.message || "Failed to load seller applications.",
        };
      }

      return {
        status: "ok",
        applications: json.data,
        meta: json.meta,
      };
    } catch (error) {
      console.error("Failed to fetch seller applications:", error);
      return {
        status: "error",
        message: "Failed to load seller applications. Please try again.",
      };
    }
  }

  const filterKey = `${search}|${status}|${page}`;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Seller Applications
        </h1>
        <p className="text-sm text-muted-foreground">
          Review and approve or reject Become-a-Seller requests.
        </p>
      </header>

      <Suspense fallback={<div className="h-8" />}>
        <ApplicationsFilters />
      </Suspense>
      <Suspense key={filterKey} fallback={<ApplicationsTableSkeleton />}>
        <ApplicationsTableSection getApplications={getApplications} />
      </Suspense>
    </div>
  );
}
