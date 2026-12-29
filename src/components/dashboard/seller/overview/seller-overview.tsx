import type { ReactNode } from "react";
import { Package, ShoppingCart, Star, Wallet } from "lucide-react";

import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  CatalogueStatusSection,
  type CatalogueStatusFetchResult,
} from "./catalogue-status";
import { SalesTrendChart } from "./sales-over-time";
import { getDummySellerOverview } from "./dummy-data";
import { EarningsChartCard } from "./earnings-over-time";
import {
  formatDeltaPercent,
  getComparisonLabel,
  getDeltaPercent,
} from "./overview-utils";
import { PeriodSwitch } from "./period-switch";
import { TopProductsChart } from "./top-products-chart";
import type {
  EarningsFetchResult,
  OverviewPeriod,
  SalesTrendFetchResult,
  TopProductsFetchResult,
} from "./types";

export type SellerOverviewProps = {
  period: OverviewPeriod;
  catalogueStatus: CatalogueStatusFetchResult;
  salesTrend: SalesTrendFetchResult;
  earnings: EarningsFetchResult;
  topProducts: TopProductsFetchResult;
};

function ChartCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function SellerOverview({
  period,
  catalogueStatus,
  salesTrend,
  earnings,
  topProducts,
}: SellerOverviewProps) {
  // Rating is still sample data.
  const data = getDummySellerOverview(period);
  const topProductsData =
    topProducts.status === "ok" ? topProducts.data.products : null;

  const earningsTotal =
    earnings.status === "ok" ? earnings.data.totalNet : null;

  const sales = salesTrend.status === "ok" ? salesTrend.data : null;
  const salesDelta = sales
    ? getDeltaPercent(sales.total, sales.previousTotal)
    : null;
  const salesComparison = getComparisonLabel(period);

  // Catalogue numbers have no time filter, so they come from their own endpoint.
  const catalogue = catalogueStatus;
  const productsLive =
    catalogue.status === "ok" ? catalogue.data.counts.approved : null;

  const kpis = [
    {
      label: "Total sales",
      value: sales ? formatPurchaseAmount(sales.total) : "—",
      icon: ShoppingCart,
      delta: salesDelta,
      note: sales
        ? salesComparison
        : "Could not load sales",
    },
    {
      label: "Net earnings",
      value:
        earningsTotal === null ? "—" : formatPurchaseAmount(earningsTotal),
      icon: Wallet,
      delta: null as number | null,
      note:
        earnings.status === "ok"
          ? "After 10% platform fee"
          : "Could not load earnings",
    },
    {
      label: "Average rating",
      value: `${data.averageRating.toFixed(1)} / 5`,
      icon: Star,
      delta: null as number | null,
      note: `From ${data.totalReviews.toLocaleString("en-US")} reviews`,
    },
    {
      label: "Products live",
      value: productsLive === null ? "—" : productsLive.toLocaleString("en-US"),
      icon: Package,
      delta: null as number | null,
      note:
        catalogue.status === "ok"
          ? `${catalogue.data.counts.pending} pending · ${catalogue.data.counts.rejected} rejected`
          : "Could not load product counts",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PeriodSwitch period={period} />
        <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-xs">
          Sample data
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          const isDelta = kpi.delta !== null;

          return (
            <Card key={kpi.label} size="sm">
              <CardContent className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {kpi.label}
                  </p>
                  <p className="mt-0.5 truncate text-xl font-semibold tracking-tight text-foreground">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {isDelta ? (
                      <>
                        <span
                          className={
                            kpi.delta! > 0
                              ? "font-semibold text-chart-3"
                              : kpi.delta! < 0
                                ? "font-semibold text-destructive"
                                : "font-semibold text-foreground"
                          }
                        >
                          {formatDeltaPercent(kpi.delta)}
                        </span>{" "}
                        {kpi.note}
                      </>
                    ) : (
                      kpi.note
                    )}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <CatalogueStatusSection result={catalogueStatus} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ChartCard
          title="Sales over time"
          description={`Paid sales in the ${data.periodLabel.toLowerCase()}, compared with the period before.`}
        >
          {sales ? (
            <SalesTrendChart
              data={sales.points}
              showPrevious={period !== "all"}
            />
          ) : (
            <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
              Could not load sales.
            </div>
          )}
        </ChartCard>

        <ChartCard
          title="Earnings over time"
          description="Your 90% net next to the 10% platform fee on paid orders."
        >
          <EarningsChartCard result={earnings} />
        </ChartCard>

        <ChartCard
          title="Top 5 products"
          description={`Best sellers by units sold in the ${data.periodLabel.toLowerCase()}.`}
        >
          {topProductsData ? (
            <TopProductsChart products={topProductsData} />
          ) : (
            <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
              Could not load top products.
            </div>
          )}
        </ChartCard>
      </div>
    </div>
  );
}
