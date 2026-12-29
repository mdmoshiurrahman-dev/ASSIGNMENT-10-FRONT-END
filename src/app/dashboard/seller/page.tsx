import type { Metadata } from "next";

import {
  getCatalogueStatusSummary,
  getEarningsSummary,
  getSalesTrendSummary,
  getTopProductsSummary,
  parseOverviewPeriod,
  SellerOverview,
} from "@/components/dashboard/seller/overview";

export const metadata: Metadata = {
  title: "Overview | PixelMart",
  description: "Track your sales, earnings and product status on PixelMart.",
};

export default async function SellerDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const period = parseOverviewPeriod(params.period);

  const [catalogueStatus, salesTrend, earnings, topProducts] =
    await Promise.all([
      getCatalogueStatusSummary(),
      getSalesTrendSummary(period),
      getEarningsSummary(period),
      getTopProductsSummary(period),
    ]);

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Track your sales, earnings and product status.
        </p>
      </header>

      <SellerOverview
        period={period}
        catalogueStatus={catalogueStatus}
        salesTrend={salesTrend}
        earnings={earnings}
        topProducts={topProducts}
      />
    </div>
  );
}
