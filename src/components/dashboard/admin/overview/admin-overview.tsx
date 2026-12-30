import type { ReactNode } from "react";
import { ShieldCheck, ShoppingCart, Users, Wallet } from "lucide-react";

import {
  formatDeltaPercent,
  getDeltaPercent,
} from "@/components/dashboard/seller/overview/overview-utils";
import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { OrdersOverTimeChart } from "./orders-over-time-chart";
import { PaymentHealthChart } from "./payment-health-chart";
import { AdminPeriodSwitch } from "./period-switch";
import type { AdminOverviewData, AdminOverviewPeriod } from "./types";
import { UserCompositionChart } from "./user-composition-chart";
import { UserGrowthChart } from "./user-growth-chart";

type AdminOverviewProps = {
  period: AdminOverviewPeriod;
  data: AdminOverviewData;
};

function ChartCard({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function AdminOverview({ period, data }: AdminOverviewProps) {
  const totalUsers = data.kpis.totalBuyers + data.kpis.totalSellers;
  const revenueDelta =
    period === "all"
      ? null
      : getDeltaPercent(data.kpis.grossRevenue, data.kpis.previousGrossRevenue);
  const ordersDelta =
    period === "all"
      ? null
      : getDeltaPercent(data.kpis.paidOrders, data.kpis.previousPaidOrders);

  const kpis = [
    {
      label: "Total users",
      value: totalUsers.toLocaleString("en-US"),
      icon: Users,
      delta: null as number | null,
      note: `${data.kpis.totalBuyers.toLocaleString("en-US")} buyers · ${data.kpis.totalSellers.toLocaleString("en-US")} sellers`,
    },
    {
      label: "Verified revenue",
      value: formatPurchaseAmount(data.kpis.grossRevenue),
      icon: Wallet,
      delta: revenueDelta,
      note:
        revenueDelta !== null
          ? data.comparisonLabel
          : `10% fee: ${formatPurchaseAmount(data.kpis.platformFee)}`,
    },
    {
      label: "Paid orders",
      value: data.kpis.paidOrders.toLocaleString("en-US"),
      icon: ShoppingCart,
      delta: ordersDelta,
      note: data.comparisonLabel,
    },
    {
      label: "Payment success",
      value: `${data.kpis.paymentSuccessRate.toFixed(1)}%`,
      icon: ShieldCheck,
      delta: null as number | null,
      note: `${data.paymentTotals.failed} failed · ${data.paymentTotals.pending} pending`,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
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

      <div className="flex flex-wrap items-center justify-between gap-2">
        <AdminPeriodSwitch period={period} />
        <Badge variant="secondary" className="text-xs font-medium">
          Sample data preview
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <ChartCard
          title="Orders over time"
          description={`Paid orders and gross revenue in the ${data.periodLabel.toLowerCase()}.`}
        >
          <OrdersOverTimeChart data={data.ordersOverTime} />
        </ChartCard>

        <ChartCard
          title="User growth over time"
          description={`New buyers and sellers registered in the ${data.periodLabel.toLowerCase()}.`}
        >
          <UserGrowthChart data={data.userGrowth} />
        </ChartCard>

        <ChartCard
          title="Payment health"
          description={`Breakdown of success, pending, failed, and cancelled payments (${data.paymentTotals.total.toLocaleString("en-US")} total).`}
          action={
            <Badge
              variant="outline"
              className="shrink-0 font-semibold text-chart-3"
            >
              {data.paymentTotals.successRate.toFixed(1)}% success
            </Badge>
          }
        >
          <PaymentHealthChart
            data={data.paymentHealth}
            totals={data.paymentTotals}
          />
        </ChartCard>

        <ChartCard
          title="User composition"
          description="Share of buyers and sellers across the marketplace."
        >
          <UserCompositionChart data={data.userComposition} />
        </ChartCard>
      </div>
    </div>
  );
}
