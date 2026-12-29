"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { OverviewTooltip } from "../chart-tooltip";
import type { CatalogueStatusSummary } from "./catalogue-status-types";

type Row = {
  status: string;
  count: number;
  color: string;
};

type CatalogueStatusChartProps = {
  summary: CatalogueStatusSummary;
};

export function CatalogueStatusChart({ summary }: CatalogueStatusChartProps) {
  const rows: Row[] = [
    { status: "Approved", count: summary.counts.approved, color: "var(--chart-3)" },
    { status: "Pending", count: summary.counts.pending, color: "var(--chart-4)" },
    { status: "Rejected", count: summary.counts.rejected, color: "var(--chart-5)" },
    { status: "Archived", count: summary.counts.archived, color: "var(--chart-2)" },
  ];

  const visibleTotal = rows.reduce((sum, row) => sum + row.count, 0);

  if (visibleTotal === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        Add a product to see its review status here.
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">
          {summary.total.toLocaleString("en-US")}
        </span>{" "}
        products in total
      </p>
      <div
        className="h-[240px] w-full"
        role="img"
        aria-label="Product count by status: approved, pending, rejected and archived"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={rows}
            margin={{ top: 20, right: 8, bottom: 4, left: 0 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="status"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              width={28}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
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

                const percent = Math.round((row.count / visibleTotal) * 100);

                return (
                  <OverviewTooltip
                    title={row.status}
                    rows={[
                      {
                        label: "Products",
                        value: `${row.count.toLocaleString("en-US")} (${percent}%)`,
                        color: row.color,
                      },
                    ]}
                  />
                );
              }}
            />
            <Bar
              dataKey="count"
              radius={[6, 6, 0, 0]}
              maxBarSize={72}
              isAnimationActive={false}
            >
              {rows.map((row) => (
                <Cell key={row.status} fill={row.color} />
              ))}
              <LabelList
                dataKey="count"
                position="top"
                fill="var(--foreground)"
                fontSize={12}
                fontWeight={600}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
