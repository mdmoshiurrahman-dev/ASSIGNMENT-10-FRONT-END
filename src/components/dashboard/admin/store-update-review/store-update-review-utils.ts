import { format } from "date-fns";

import type { StoreUpdateReviewStatus } from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const STORE_UPDATE_REVIEW_BASE_PATH =
  "/dashboard/admin/store-update-review";
export const DEFAULT_STORE_UPDATE_REVIEW_STATUS: StoreUpdateReviewStatus =
  "pending";
export const DEFAULT_PAGE = 1;

export const STORE_UPDATE_REVIEW_TABS: Option<StoreUpdateReviewStatus>[] = [
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

export const STORE_UPDATE_REVIEW_TABLE_COLUMNS = [
  { label: "Seller", className: "px-4" },
  { label: "Store", className: "px-4" },
  { label: "Submitted", className: "px-4" },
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

export function parseStoreUpdateReviewStatus(
  value: string | null | undefined,
): StoreUpdateReviewStatus {
  if (
    !value ||
    !STORE_UPDATE_REVIEW_TABS.some((option) => option.value === value)
  ) {
    return DEFAULT_STORE_UPDATE_REVIEW_STATUS;
  }

  return value as StoreUpdateReviewStatus;
}

export function buildStoreUpdateReviewHref({
  status = DEFAULT_STORE_UPDATE_REVIEW_STATUS,
  search = "",
  page = DEFAULT_PAGE,
}: {
  status?: StoreUpdateReviewStatus;
  search?: string;
  page?: number;
} = {}): string {
  const params = new URLSearchParams();

  if (status !== DEFAULT_STORE_UPDATE_REVIEW_STATUS) {
    params.set("status", status);
  }

  const trimmedSearch = search.trim();
  if (trimmedSearch) {
    params.set("search", trimmedSearch);
  }

  if (page > DEFAULT_PAGE) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query
    ? `${STORE_UPDATE_REVIEW_BASE_PATH}?${query}`
    : STORE_UPDATE_REVIEW_BASE_PATH;
}

export function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "S";
}

export function formatSubmittedDate(value: string): {
  date: string;
  time: string;
} {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return { date: "—", time: "" };
  }

  return {
    date: format(parsed, "MMM d, yyyy"),
    time: format(parsed, "h:mm a"),
  };
}
