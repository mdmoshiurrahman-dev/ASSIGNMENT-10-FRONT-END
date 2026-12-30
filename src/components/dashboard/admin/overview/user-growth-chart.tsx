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

import { ChartLegend } from "@/components/dashboard/seller/overview/chart-legend";
import { OverviewTooltip } from "@/components/dashboard/seller/overview/chart-tooltip";

import type { UserGrowthPoint } from "./types";

type UserGrowthChartProps = {
  data: UserGrowthPoint[];
};

export function UserGrowthChart({ data }: UserGrowthChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[260px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No user growth data in this period.
      </div>
    );
  }

  return (
    <div>
      <ChartLegend
        items={[
          { label: "Buyers", color: "var(--chart-1)" },
          { label: "Sellers", color: "var(--chart-2)" },
        ]}
      />
      <div
        className="h-[240px] w-full"
        role="img"
        aria-label="Area chart showing buyer and seller registration growth over time"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 4, right: 12, bottom: 4, left: 0 }}
          >
            <defs>
              <linearGradient id="adminBuyersFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.04} />
              </linearGradient>
              <linearGradient id="adminSellersFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0.05} />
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
              width={40}
              allowDecimals={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) {
                  return null;
                }

                const row = payload[0]?.payload as UserGrowthPoint | undefined;
                if (!row) {
                  return null;
                }

                return (
                  <OverviewTooltip
                    title={row.label}
                    rows={[
                      {
                        label: "Buyers",
                        value: row.buyers.toLocaleString("en-US"),
                        color: "var(--chart-1)",
                      },
                      {
                        label: "Sellers",
                        value: row.sellers.toLocaleString("en-US"),
                        color: "var(--chart-2)",
                      },
                      {
                        label: "Total",
                        value: (row.buyers + row.sellers).toLocaleString(
                          "en-US",
                        ),
                      },
                    ]}
                  />
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="buyers"
              stroke="var(--chart-1)"
              strokeWidth={2}
              fill="url(#adminBuyersFill)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="sellers"
              stroke="var(--chart-2)"
              strokeWidth={2}
              fill="url(#adminSellersFill)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
