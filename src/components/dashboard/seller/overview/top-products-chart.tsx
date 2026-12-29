"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";

import { OverviewTooltip } from "./chart-tooltip";
import type { TopProduct } from "./types";

type TopProductsChartProps = {
  products: TopProduct[];
};

type Row = {
  name: string;
  unitsSold: number;
  unitsLabel: string;
  revenue: number;
  revenueLabel: string;
};

export function TopProductsChart({ products }: TopProductsChartProps) {
  if (products.length === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No product sales in this period.
      </div>
    );
  }

  const rows: Row[] = products.map((product) => ({
    name: product.name,
    unitsSold: product.unitsSold,
    unitsLabel: product.unitsSold.toLocaleString("en-US"),
    revenue: product.revenue,
    revenueLabel: formatPurchaseAmount(product.revenue),
  }));

  return (
    <div
      className="h-[240px] w-full"
      role="img"
      aria-label="Top 5 products ranked by units sold"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={rows}
          layout="vertical"
          margin={{ top: 4, right: 48, bottom: 4, left: 4 }}
          barCategoryGap={12}
        >
          <CartesianGrid
            horizontal={false}
            strokeDasharray="3 3"
            stroke="var(--border)"
          />
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="name"
            width={108}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={(value: string) =>
              value.length > 14 ? `${value.slice(0, 13)}…` : value
            }
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.4 }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) {
                return null;
              }

              const row = payload[0]?.payload as Row | undefined;
              if (!row) {
                return null;
              }

              return (
                <OverviewTooltip
                  title={row.name}
                  rows={[
                    {
                      label: "Units sold",
                      value: row.unitsLabel,
                      color: "var(--chart-1)",
                    },
                    {
                      label: "Revenue",
                      value: row.revenueLabel,
                    },
                  ]}
                />
              );
            }}
          />
          <Bar
            dataKey="unitsSold"
            fill="var(--chart-1)"
            radius={[0, 6, 6, 0]}
            maxBarSize={22}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="unitsLabel"
              position="right"
              fill="var(--foreground)"
              fontSize={12}
              fontWeight={600}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
