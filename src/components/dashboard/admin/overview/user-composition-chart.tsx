"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { OverviewTooltip } from "@/components/dashboard/seller/overview/chart-tooltip";

import type { UserCompositionItem } from "./types";

type UserCompositionChartProps = {
  data: UserCompositionItem[];
};

export function UserCompositionChart({ data }: UserCompositionChartProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  if (total === 0) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
        No buyer or seller data yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
      <div
        className="relative h-[220px] w-full max-w-[220px] shrink-0"
        role="img"
        aria-label="User composition donut chart showing buyers and sellers percentage"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="role"
              innerRadius={64}
              outerRadius={92}
              paddingAngle={3}
              strokeWidth={0}
              isAnimationActive={false}
            >
              {data.map((entry) => (
                <Cell key={entry.role} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) {
                  return null;
                }

                const item = payload[0]?.payload as
                  | UserCompositionItem
                  | undefined;
                if (!item) {
                  return null;
                }

                const pct = ((item.count / total) * 100).toFixed(1);

                return (
                  <OverviewTooltip
                    title={item.role}
                    rows={[
                      {
                        label: "Users",
                        value: item.count.toLocaleString("en-US"),
                        color: item.color,
                      },
                      {
                        label: "Share",
                        value: `${pct}%`,
                      },
                    ]}
                  />
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold tracking-tight text-foreground">
            {total.toLocaleString("en-US")}
          </span>
          <span className="text-xs text-muted-foreground">Total users</span>
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col gap-3">
        {data.map((item) => {
          const pct = ((item.count / total) * 100).toFixed(1);

          return (
            <div
              key={item.role}
              className="flex flex-col gap-1.5 rounded-lg border border-border bg-muted/30 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  {item.role}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {pct}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {item.count.toLocaleString("en-US")} accounts
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
