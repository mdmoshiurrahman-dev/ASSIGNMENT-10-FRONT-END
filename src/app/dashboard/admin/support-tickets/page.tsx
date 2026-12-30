import Link from "next/link";
import { AlertCircle } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { SupportTicketsEmptyState } from "@/components/dashboard/admin/support-tickets/support-tickets-empty-state";
import { SupportTicketsHeader } from "@/components/dashboard/admin/support-tickets/support-tickets-header";
import { SupportTicketsSort } from "@/components/dashboard/admin/support-tickets/support-tickets-sort";
import { SupportTicketsStats } from "@/components/dashboard/admin/support-tickets/support-tickets-stats";
import { SupportTicketsTable } from "@/components/dashboard/admin/support-tickets/support-tickets-table";
import {
  SupportTicketsTabs,
  type SupportTicketStatusTab,
} from "@/components/dashboard/admin/support-tickets/support-tickets-tabs";
import type { SupportTicketsResponse } from "@/components/dashboard/admin/support-tickets/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type AdminSupportTicketsPageProps = {
  searchParams: Promise<{
    status?: string | string[];
    sort?: string | string[];
    page?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function AdminSupportTicketsPage({
  searchParams,
}: AdminSupportTicketsPageProps) {
  const params = await searchParams;

  const rawStatus = getQueryValue(params.status);
  const status: SupportTicketStatusTab =
    rawStatus === "open" || rawStatus === "resolved" ? rawStatus : "all";
  const sort = getQueryValue(params.sort) === "oldest" ? "oldest" : "newest";
  const rawPage = Number.parseInt(getQueryValue(params.page) || "1", 10);
  const page = Number.isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;

  const query = new URLSearchParams();
  query.set("status", status);
  query.set("sort", sort);
  query.set("page", String(page));

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/support-tickets?${query.toString()}`;

  let result: SupportTicketsResponse["data"] | null = null;
  let errorMessage: string | null = null;

  try {
    const token = await getJwtInServer();
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    const json = (await res.json().catch(() => null)) as
      | SupportTicketsResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      errorMessage = json?.message || "Failed to load support tickets.";
    } else {
      result = json.data;
    }
  } catch (error) {
    console.error("Failed to fetch support tickets:", error);
    errorMessage = "Failed to load support tickets. Please try again.";
  }

  const counts = result?.counts ?? {
    total: 0,
    open: 0,
    resolved: 0,
    paymentIssues: 0,
  };
  const items = result?.items ?? [];
  const meta = result?.meta ?? {
    totalCount: 0,
    currentPage: page,
    totalPages: 1,
    pageSize: 12,
  };

  const hasActiveFilters = status !== "all";

  return (
    <div className="flex-1 space-y-6 p-4 md:p-6">
      <SupportTicketsHeader />

      <SupportTicketsStats
        total={counts.total}
        open={counts.open}
        resolved={counts.resolved}
        paymentIssues={counts.paymentIssues}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SupportTicketsTabs
          activeStatus={status}
          sort={sort}
          counts={{
            all: counts.total,
            open: counts.open,
            resolved: counts.resolved,
          }}
        />

        <SupportTicketsSort />
      </div>

      {errorMessage ? (
        <Card className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-base font-semibold">
              Unable to load support tickets
            </h2>
            <p className="text-sm text-muted-foreground">{errorMessage}</p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href="/dashboard/admin/support-tickets" />}
            variant="outline"
            size="sm"
          >
            Try again
          </Button>
        </Card>
      ) : items.length === 0 ? (
        <SupportTicketsEmptyState hasActiveFilters={hasActiveFilters} />
      ) : (
        <SupportTicketsTable
          tickets={items}
          currentPage={meta.currentPage}
          totalPages={meta.totalPages}
          status={status}
          sort={sort}
        />
      )}
    </div>
  );
}
