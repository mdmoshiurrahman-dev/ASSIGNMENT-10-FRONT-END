"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartLegend } from "@/components/dashboard/seller/overview/chart-legend";
import { OverviewTooltip } from "@/components/dashboard/seller/overview/chart-tooltip";
import { formatCompactAmount } from "@/components/dashboard/seller/overview/overview-utils";
import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";

import type { OrdersOverTimePoint } from "./types";

type OrdersOverTimeChartProps = {
  data: OrdersOverTimePoint[];
};

export function OrdersOverTimeChart({ data }: OrdersOverTimeChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[260px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No order activity in this period.
      </div>
    );
  }

  return (
    <div>
      <ChartLegend
        items={[
          { label: "Paid orders", color: "var(--chart-1)" },
          { label: "Revenue", color: "var(--chart-3)" },
        ]}
      />
      <div
        className="h-[240px] w-full"
        role="img"
        aria-label="Combined bar and line chart showing paid orders and gross revenue over time"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 4, right: 8, bottom: 4, left: 0 }}
          >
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
              yAxisId="orders"
              axisLine={false}
              tickLine={false}
              width={36}
              allowDecimals={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <YAxis
              yAxisId="revenue"
              orientation="right"
              axisLine={false}
              tickLine={false}
              width={56}
              tickFormatter={(value: number) => formatCompactAmount(value)}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)", opacity: 0.4 }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) {
                  return null;
                }

                const row = payload[0]?.payload as
                  | OrdersOverTimePoint
                  | undefined;
                if (!row) {
                  return null;
                }

                return (
                  <OverviewTooltip
                    title={row.label}
                    rows={[
                      {
                        label: "Paid orders",
                        value: row.orders.toLocaleString("en-US"),
                        color: "var(--chart-1)",
                      },
                      {
                        label: "Revenue",
                        value: formatPurchaseAmount(row.revenue),
                        color: "var(--chart-3)",
                      },
                    ]}
                  />
                );
              }}
            />
            <Bar
              yAxisId="orders"
              dataKey="orders"
              fill="var(--chart-1)"
              radius={[6, 6, 0, 0]}
              maxBarSize={36}
              fillOpacity={0.85}
              isAnimationActive={false}
            />
            <Line
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              stroke="var(--chart-3)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "var(--chart-3)", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "var(--chart-3)" }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
