"use client";

import { BarChart3 } from "lucide-react";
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

import type { RatingDistributionItem } from "./types";

type RatingDistributionChartProps = {
  data: RatingDistributionItem[];
  totalReviews: number;
};

type ChartRow = {
  rating: string;
  count: number;
  countLabel: string;
  percent: number;
};

export function RatingDistributionChart({
  data,
  totalReviews,
}: RatingDistributionChartProps) {
  if (totalReviews === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-10 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <BarChart3 className="size-5" aria-hidden="true" />
        </span>
        <h3 className="mt-3 text-sm font-semibold">No ratings yet</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          The rating distribution will appear here after buyers review your
          products.
        </p>
      </div>
    );
  }

  const rows: ChartRow[] = data.map((item) => ({
    rating: `${item.rating} star`,
    count: item.count,
    countLabel: item.count.toLocaleString("en-US"),
    percent: Math.round((item.count / totalReviews) * 100),
  }));

  return (
    <div
      className="h-[240px] w-full"
      role="img"
      aria-label="Rating distribution from 5 stars down to 1 star"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={rows}
          layout="vertical"
          margin={{ top: 4, right: 44, bottom: 4, left: 4 }}
          barCategoryGap={12}
        >
          <defs>
            <linearGradient id="sellerRatingBar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <CartesianGrid
            horizontal={false}
            strokeDasharray="3 3"
            stroke="var(--border)"
          />
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="rating"
            width={54}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.4 }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) {
                return null;
              }

              const row = payload[0]?.payload as ChartRow | undefined;
              if (!row) {
                return null;
              }

              return (
                <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
                  <p className="font-semibold text-foreground">{row.rating}</p>
                  <p className="mt-0.5 text-muted-foreground">
                    {row.countLabel} {row.count === 1 ? "review" : "reviews"} (
                    {row.percent}%)
                  </p>
                </div>
              );
            }}
          />
          <Bar
            dataKey="count"
            fill="url(#sellerRatingBar)"
            radius={[0, 6, 6, 0]}
            maxBarSize={24}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="countLabel"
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
