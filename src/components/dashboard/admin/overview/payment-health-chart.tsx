"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartLegend } from "@/components/dashboard/seller/overview/chart-legend";
import { OverviewTooltip } from "@/components/dashboard/seller/overview/chart-tooltip";

import type { PaymentHealthPoint, PaymentHealthTotals } from "./types";

type PaymentHealthChartProps = {
  data: PaymentHealthPoint[];
  totals: PaymentHealthTotals;
};

const PAYMENT_SERIES = [
  { key: "success", label: "Success", color: "var(--chart-3)" },
  { key: "pending", label: "Pending", color: "var(--chart-4)" },
  { key: "failed", label: "Failed", color: "var(--chart-5)" },
  { key: "cancelled", label: "Cancelled", color: "var(--muted-foreground)" },
] as const;

export function PaymentHealthChart({ data, totals }: PaymentHealthChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[260px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No payment records in this period.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PAYMENT_SERIES.map((series) => {
          const count = totals[series.key];
          const pct =
            totals.total > 0 ? ((count / totals.total) * 100).toFixed(1) : "0.0";

          return (
            <div
              key={series.key}
              className="rounded-lg border border-border bg-muted/30 px-2.5 py-2"
            >
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: series.color }}
                  aria-hidden="true"
                />
                {series.label}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {count.toLocaleString("en-US")}{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  ({pct}%)
                </span>
              </p>
            </div>
          );
        })}
      </div>

      <div>
        <ChartLegend
          items={PAYMENT_SERIES.map((series) => ({
            label: series.label,
            color: series.color,
          }))}
        />
        <div
          className="h-[200px] w-full"
          role="img"
          aria-label="Stacked bar chart showing success, pending, failed, and cancelled payments over time"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 4, right: 12, bottom: 4, left: 0 }}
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
                axisLine={false}
                tickLine={false}
                width={36}
                allowDecimals={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) {
                    return null;
                  }

                  const row = payload[0]?.payload as
                    | PaymentHealthPoint
                    | undefined;
                  if (!row) {
                    return null;
                  }

                  return (
                    <OverviewTooltip
                      title={row.label}
                      rows={PAYMENT_SERIES.map((series) => ({
                        label: series.label,
                        value: row[series.key].toLocaleString("en-US"),
                        color: series.color,
                      }))}
                    />
                  );
                }}
              />
              <Bar
                dataKey="success"
                stackId="payments"
                fill="var(--chart-3)"
                maxBarSize={36}
                isAnimationActive={false}
              />
              <Bar
                dataKey="pending"
                stackId="payments"
                fill="var(--chart-4)"
                maxBarSize={36}
                isAnimationActive={false}
              />
              <Bar
                dataKey="failed"
                stackId="payments"
                fill="var(--chart-5)"
                maxBarSize={36}
                isAnimationActive={false}
              />
              <Bar
                dataKey="cancelled"
                stackId="payments"
                fill="var(--muted-foreground)"
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
