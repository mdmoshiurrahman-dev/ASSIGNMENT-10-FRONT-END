import { format } from "date-fns";

import { PRODUCT_CATEGORIES } from "@/components/dashboard/seller/const_data/product-categories";

import type { SellerProductFilterStatus } from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const DEFAULT_SELLER_PRODUCT_STATUS: SellerProductFilterStatus = "all";
export const DEFAULT_SELLER_PRODUCT_CATEGORY = "all";
export const DEFAULT_SELLER_PRODUCTS_PAGE = 1;

export const SELLER_PRODUCT_STATUS_OPTIONS: Option<SellerProductFilterStatus>[] =
  [
    { value: "all", label: "All" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ];

export const SELLER_PRODUCT_CATEGORY_OPTIONS: Option<string>[] = [
  { value: DEFAULT_SELLER_PRODUCT_CATEGORY, label: "All categories" },
  ...PRODUCT_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  })),
];

export const SELLER_PRODUCTS_TABLE_COLUMNS = [
  { label: "Product", className: "px-4" },
  { label: "Price", className: "px-4" },
  { label: "Status", className: "px-4" },
  { label: "Sales", className: "px-4" },
  { label: "Updated", className: "px-4" },
  { label: "Actions", className: "px-4 text-right" },
];

export function parsePage(value: string | null | undefined): number {
  const trimmed = value?.trim() ?? "";

  if (!/^[1-9]\d*$/.test(trimmed)) {
    return DEFAULT_SELLER_PRODUCTS_PAGE;
  }

  const page = Number(trimmed);
  return Number.isSafeInteger(page) ? page : DEFAULT_SELLER_PRODUCTS_PAGE;
}

export function parseSellerProductStatusFilter(
  value: string | null | undefined,
): SellerProductFilterStatus {
  if (
    !value ||
    !SELLER_PRODUCT_STATUS_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_SELLER_PRODUCT_STATUS;
  }

  return value as SellerProductFilterStatus;
}

export function parseSellerProductCategoryFilter(
  value: string | null | undefined,
): string {
  if (
    !value ||
    !SELLER_PRODUCT_CATEGORY_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_SELLER_PRODUCT_CATEGORY;
  }

  return value;
}

export function formatPrice(value: number): string {
  return `৳${value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function formatShortDate(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return format(date, "MMM d, yyyy");
}
