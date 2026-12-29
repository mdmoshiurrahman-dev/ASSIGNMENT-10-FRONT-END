"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";

import { ChartLegend } from "./chart-legend";
import { OverviewTooltip } from "./chart-tooltip";
import { formatCompactAmount } from "./overview-utils";
import type { EarningsPoint, EarningsFetchResult } from "./types";

type EarningsChartCardProps = {
  result: EarningsFetchResult;
};

export function EarningsChartCard({ result }: EarningsChartCardProps) {
  if (result.status === "error") {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        Could not load earnings.
      </div>
    );
  }

  return <EarningsChart data={result.data.points} />;
}

export function EarningsChart({ data }: { data: EarningsPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No earnings in this period.
      </div>
    );
  }

  return (
    <div>
      <ChartLegend
        items={[
          { label: "Your net (90%)", color: "var(--chart-3)" },
          { label: "Platform fee (10%)", color: "var(--chart-4)" },
        ]}
      />
      <div
        className="h-[240px] w-full"
        role="img"
        aria-label="Stacked earnings over time: 90 percent seller net and 10 percent platform fee"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 4, right: 12, bottom: 4, left: 0 }}
          >
            <defs>
              <linearGradient id="sellerOverviewNetFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.45} />
                <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0.08} />
              </linearGradient>
              <linearGradient id="sellerOverviewFeeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-4)" stopOpacity={0.55} />
                <stop offset="100%" stopColor="var(--chart-4)" stopOpacity={0.15} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={52}
              tickFormatter={(value: number) => formatCompactAmount(value)}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) {
                  return null;
                }

                const row = payload[0]?.payload as EarningsPoint | undefined;
                if (!row) {
                  return null;
                }

                return (
                  <OverviewTooltip
                    title={row.label}
                    rows={[
                      {
                        label: "Your net",
                        value: formatPurchaseAmount(row.net),
                        color: "var(--chart-3)",
                      },
                      {
                        label: "Platform fee",
                        value: formatPurchaseAmount(row.commission),
                        color: "var(--chart-4)",
                      },
                      {
                        label: "Total sales",
                        value: formatPurchaseAmount(row.net + row.commission),
                      },
                    ]}
                  />
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="net"
              stackId="earnings"
              stroke="var(--chart-3)"
              strokeWidth={2}
              fill="url(#sellerOverviewNetFill)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="commission"
              stackId="earnings"
              stroke="var(--chart-4)"
              strokeWidth={2}
              fill="url(#sellerOverviewFeeFill)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
