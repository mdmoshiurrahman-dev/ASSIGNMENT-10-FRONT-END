"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";

import { ChartLegend } from "../chart-legend";
import { OverviewTooltip } from "../chart-tooltip";
import { formatCompactAmount } from "../overview-utils";
import type { SalesTrendPoint } from "../types";

type SalesTrendChartProps = {
  data: SalesTrendPoint[];
  showPrevious?: boolean;
};

export function SalesTrendChart({
  data,
  showPrevious = true,
}: SalesTrendChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No paid sales in this period.
      </div>
    );
  }

  return (
    <div>
      <ChartLegend
        items={[
          { label: "This period", color: "var(--chart-1)" },
          ...(showPrevious
            ? [
                {
                  label: "Previous period",
                  color: "var(--muted-foreground)",
                  dashed: true,
                },
              ]
            : []),
        ]}
      />
      <div
        className="h-[240px] w-full"
        role="img"
        aria-label="Paid sales over time, this period compared with the previous period"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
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

                const row = payload[0]?.payload as SalesTrendPoint | undefined;
                if (!row) {
                  return null;
                }

                return (
                  <OverviewTooltip
                    title={row.label}
                    rows={[
                      {
                        label: "This period",
                        value: formatPurchaseAmount(row.current),
                        color: "var(--chart-1)",
                      },
                      ...(showPrevious
                        ? [
                            {
                              label: "Previous period",
                              value: formatPurchaseAmount(row.previous),
                              color: "var(--muted-foreground)",
                            },
                          ]
                        : []),
                    ]}
                  />
                );
              }}
            />
            {showPrevious ? (
              <Line
                type="monotone"
                dataKey="previous"
                stroke="var(--muted-foreground)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                activeDot={{ r: 4 }}
                isAnimationActive={false}
              />
            ) : null}
            <Line
              type="monotone"
              dataKey="current"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              dot={{ r: 3, fill: "var(--chart-1)", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
