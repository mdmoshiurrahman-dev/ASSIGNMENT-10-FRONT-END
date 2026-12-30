import { format } from "date-fns";

import type { OrderFilterStatus } from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const DEFAULT_ORDER_STATUS_FILTER: OrderFilterStatus = "all";
export const DEFAULT_PAGE = 1;

export const ORDER_FILTER_OPTIONS: Option<OrderFilterStatus>[] = [
  { value: "all", label: "All statuses" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "cancelled", label: "Cancelled" },
];

export const ORDER_TABLE_COLUMNS = [
  { label: "Order ID", className: "px-4" },
  { label: "Buyer", className: "px-4" },
  { label: "Product", className: "px-4" },
  { label: "Amount", className: "px-4 text-right" },
  { label: "Status", className: "px-4" },
  { label: "Placed", className: "px-4" },
  { label: "Actions", className: "px-4 text-right" },
];

export function parsePage(value: string | null | undefined): number {
  const trimmed = value?.trim() ?? "";

  if (!/^[1-9]\d*$/.test(trimmed)) {
    return DEFAULT_PAGE;
  }

  const page = Number(trimmed);
  return Number.isSafeInteger(page) ? page : DEFAULT_PAGE;
}

export function parseOrderStatusFilter(
  value: string | null | undefined,
): OrderFilterStatus {
  if (
    !value ||
    !ORDER_FILTER_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_ORDER_STATUS_FILTER;
  }

  return value as OrderFilterStatus;
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatOrderDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return format(date, "MMM d, yyyy");
}

export function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "U";
}
