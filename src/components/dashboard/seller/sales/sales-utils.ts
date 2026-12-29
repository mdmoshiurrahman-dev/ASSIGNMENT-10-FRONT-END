import type { SaleSort } from "./types";

export const SALES_PAGE_SIZE = 8;
export const DEFAULT_SALES_SORT: SaleSort = "latest";

export const SALE_SORT_OPTIONS: { value: SaleSort; label: string }[] = [
  { value: "latest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export const SALE_TABLE_COLUMNS = [
  { label: "Order ID", className: "px-4" },
  { label: "Date", className: "px-4" },
  { label: "Qty", className: "px-4" },
  { label: "Net Earnings (90%)", className: "px-4 text-right" },
  { label: "Action", className: "px-4 text-right" },
];

export function parseSaleSort(value: string | null | undefined): SaleSort {
  if (
    value &&
    SALE_SORT_OPTIONS.some((option) => option.value === value)
  ) {
    return value as SaleSort;
  }

  return DEFAULT_SALES_SORT;
}

export function parseSalePage(value: string | null | undefined): number {
  const trimmed = value?.trim() ?? "";

  if (!/^[1-9]\d*$/.test(trimmed)) {
    return 1;
  }

  const page = Number(trimmed);
  return Number.isSafeInteger(page) ? page : 1;
}

export function buildSalesHref(
  basePath: string,
  {
    q,
    sort,
    page,
  }: {
    q: string;
    sort: SaleSort;
    page: number;
  },
): string {
  const params = new URLSearchParams();
  const trimmedQuery = q.trim();

  if (trimmedQuery) {
    params.set("q", trimmedQuery);
  }

  if (sort !== DEFAULT_SALES_SORT) {
    params.set("sort", sort);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function formatSaleAmount(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  return `৳${safeAmount.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function formatSaleDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
