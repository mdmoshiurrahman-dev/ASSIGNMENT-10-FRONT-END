import type { AdminOverviewPeriod } from "./types";

export const ADMIN_OVERVIEW_BASE_PATH = "/dashboard/admin";
export const DEFAULT_ADMIN_OVERVIEW_PERIOD: AdminOverviewPeriod = "30d";

export const ADMIN_OVERVIEW_PERIOD_OPTIONS: {
  value: AdminOverviewPeriod;
  shortLabel: string;
}[] = [
  { value: "7d", shortLabel: "7 days" },
  { value: "30d", shortLabel: "30 days" },
  { value: "90d", shortLabel: "90 days" },
  { value: "all", shortLabel: "All time" },
];

export function parseAdminOverviewPeriod(
  value: string | string[] | null | undefined,
): AdminOverviewPeriod {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim() ?? "";

  if (ADMIN_OVERVIEW_PERIOD_OPTIONS.some((opt) => opt.value === trimmed)) {
    return trimmed as AdminOverviewPeriod;
  }

  return DEFAULT_ADMIN_OVERVIEW_PERIOD;
}

export function buildAdminOverviewHref(period: AdminOverviewPeriod): string {
  if (period === DEFAULT_ADMIN_OVERVIEW_PERIOD) {
    return ADMIN_OVERVIEW_BASE_PATH;
  }

  return `${ADMIN_OVERVIEW_BASE_PATH}?period=${period}`;
}

export function getPeriodLabel(period: AdminOverviewPeriod): string {
  switch (period) {
    case "7d":
      return "Last 7 days";
    case "30d":
      return "Last 30 days";
    case "90d":
      return "Last 90 days";
    case "all":
      return "All time";
  }
}

export function getComparisonLabel(period: AdminOverviewPeriod): string {
  switch (period) {
    case "7d":
      return "vs previous 7 days";
    case "30d":
      return "vs previous 30 days";
    case "90d":
      return "vs previous 90 days";
    case "all":
      return "across all months";
  }
}
