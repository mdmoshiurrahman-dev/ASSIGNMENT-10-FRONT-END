import type { SellerOrderFilterStatus } from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const DEFAULT_SELLER_ORDER_FILTER_STATUS: SellerOrderFilterStatus =
  "all";

export const SELLER_ORDER_FILTER_OPTIONS: Option<SellerOrderFilterStatus>[] = [
  { value: "all", label: "All orders" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
];

export function parseSellerOrderFilterStatus(
  value: string | null | undefined,
): SellerOrderFilterStatus {
  if (
    !value ||
    !SELLER_ORDER_FILTER_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_SELLER_ORDER_FILTER_STATUS;
  }

  return value as SellerOrderFilterStatus;
}
