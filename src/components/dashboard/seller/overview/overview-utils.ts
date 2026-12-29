import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";

import type { OverviewPeriod } from "./types";

export const OVERVIEW_BASE_PATH = "/dashboard/seller";
export const DEFAULT_OVERVIEW_PERIOD: OverviewPeriod = "30d";

export const OVERVIEW_PERIOD_OPTIONS: {
  value: OverviewPeriod;
  shortLabel: string;
}[] = [
  { value: "7d", shortLabel: "7 days" },
  { value: "30d", shortLabel: "30 days" },
  { value: "90d", shortLabel: "90 days" },
  { value: "all", shortLabel: "All time" },
];

export function parseOverviewPeriod(
  value: string | null | undefined,
): OverviewPeriod {
  const trimmed = value?.trim() ?? "";

  if (OVERVIEW_PERIOD_OPTIONS.some((option) => option.value === trimmed)) {
    return trimmed as OverviewPeriod;
  }

  return DEFAULT_OVERVIEW_PERIOD;
}

export function getComparisonLabel(period: OverviewPeriod): string {
  if (period === "7d") {
    return "vs previous 7 days";
  }

  if (period === "30d") {
    return "vs previous 30 days";
  }

  if (period === "90d") {
    return "vs previous 13 weeks";
  }

  return "no earlier period to compare";
}

export function buildOverviewHref(period: OverviewPeriod): string {
  if (period === DEFAULT_OVERVIEW_PERIOD) {
    return OVERVIEW_BASE_PATH;
  }

  return `${OVERVIEW_BASE_PATH}?period=${period}`;
}

export function getDeltaPercent(
  current: number,
  previous: number,
): number | null {
  if (
    !Number.isFinite(current) ||
    !Number.isFinite(previous) ||
    previous <= 0
  ) {
    return null;
  }

  return Math.round(((current - previous) / previous) * 100);
}

export function formatDeltaPercent(delta: number | null): string {
  if (delta === null) {
    return "—";
  }

  if (delta === 0) {
    return "0%";
  }

  return `${delta > 0 ? "+" : "−"}${Math.abs(delta)}%`;
}

export function formatCompactAmount(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  if (safeAmount >= 1000) {
    const thousands = safeAmount / 1000;
    return `৳${thousands.toLocaleString("en-US", {
      maximumFractionDigits: 1,
    })}k`;
  }

  return formatPurchaseAmount(safeAmount);
}
