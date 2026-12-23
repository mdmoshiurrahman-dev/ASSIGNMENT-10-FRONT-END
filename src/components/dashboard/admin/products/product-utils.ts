import { PRODUCT_CATEGORIES } from "@/components/dashboard/seller/const_data/product-categories";

import type { ProductFilterStatus, ProductStatus } from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const DEFAULT_PRODUCT_STATUS_FILTER: ProductFilterStatus = "pending";
export const DEFAULT_PRODUCT_CATEGORY_FILTER = "all";
export const DEFAULT_PAGE = 1;

export const PRODUCT_STATUS_OPTIONS: Option<ProductStatus>[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export const PRODUCT_STATUS_FILTER_OPTIONS: Option<ProductFilterStatus>[] = [
  ...PRODUCT_STATUS_OPTIONS,
  { value: "all", label: "All" },
];

export const PRODUCT_CATEGORY_FILTER_OPTIONS: Option<string>[] = [
  { value: DEFAULT_PRODUCT_CATEGORY_FILTER, label: "All categories" },
  ...PRODUCT_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  })),
];

export const PRODUCT_TABLE_COLUMNS = [
  { label: "Product", className: "px-4" },
  { label: "Seller", className: "px-4" },
  { label: "Category", className: "px-4" },
  { label: "Status", className: "px-4" },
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

export function parseProductStatusFilter(
  value: string | null | undefined,
): ProductFilterStatus {
  if (
    !value ||
    !PRODUCT_STATUS_FILTER_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_PRODUCT_STATUS_FILTER;
  }

  return value as ProductFilterStatus;
}

export function parseProductCategoryFilter(
  value: string | null | undefined,
): string {
  if (
    !value ||
    !PRODUCT_CATEGORY_FILTER_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_PRODUCT_CATEGORY_FILTER;
  }

  return value;
}
