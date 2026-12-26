import type {
  PurchaseDateSort,
  PurchasePriceSort,
  PurchaseSort,
} from "./types";

export const PURCHASES_PAGE_SIZE = 12;
export const DEFAULT_PURCHASE_DATE_SORT: PurchaseDateSort = "latest";
export const DEFAULT_PURCHASE_SORT: PurchaseSort = {
  date: DEFAULT_PURCHASE_DATE_SORT,
  price: null,
};

export const PURCHASE_DATE_SORT_OPTIONS: {
  value: PurchaseDateSort;
  label: string;
}[] = [
  { value: "latest", label: "Latest to oldest" },
  { value: "oldest", label: "Oldest to latest" },
];

export const PURCHASE_PRICE_SORT_OPTIONS: {
  value: PurchasePriceSort;
  label: string;
}[] = [
  { value: "default", label: "Default" },
  { value: "price_desc", label: "High to Low" },
  { value: "price_asc", label: "Low to High" },
];

export const PURCHASE_TABLE_COLUMNS = [
  { label: "Product Title", className: "px-4" },
  { label: "Category", className: "px-4" },
  { label: "Order ID", className: "px-4" },
  { label: "Seller", className: "px-4" },
  { label: "Paid On", className: "px-4" },
  { label: "Amount", className: "px-4 text-right" },
  { label: "Actions", className: "px-4 text-right" },
];

export function parsePurchaseDateSort(
  value: string | null | undefined,
): PurchaseDateSort {
  if (
    value &&
    PURCHASE_DATE_SORT_OPTIONS.some((option) => option.value === value)
  ) {
    return value as PurchaseDateSort;
  }

  return DEFAULT_PURCHASE_DATE_SORT;
}

export function parsePurchasePriceSort(
  value: string | null | undefined,
): PurchasePriceSort | null {
  if (
    value &&
    PURCHASE_PRICE_SORT_OPTIONS.some((option) => option.value === value)
  ) {
    return value as PurchasePriceSort;
  }

  return null;
}

export function parsePurchaseSort(
  value: string | null | undefined,
): PurchaseSort {
  return {
    date: parsePurchaseDateSort(value),
    price: null,
  };
}

export function parsePurchasePage(value: string | null | undefined): number {
  const trimmed = value?.trim() ?? "";

  if (!/^[1-9]\d*$/.test(trimmed)) {
    return 1;
  }

  const page = Number(trimmed);
  return Number.isSafeInteger(page) ? page : 1;
}

export function buildPurchasesHref(
  basePath: string,
  {
    q,
    sort,
    page,
  }: {
    q: string;
    sort: PurchaseSort;
    page: number;
  },
): string {
  const params = new URLSearchParams();
  const trimmedQuery = q.trim();

  if (trimmedQuery) {
    params.set("q", trimmedQuery);
  }

  if (sort.date !== DEFAULT_PURCHASE_DATE_SORT) {
    params.set("sort", sort.date);
  }

  if (sort.price) {
    params.set("price", sort.price);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function formatPurchaseAmount(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  return `৳${safeAmount.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function formatPurchaseDate(value: string): string {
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
