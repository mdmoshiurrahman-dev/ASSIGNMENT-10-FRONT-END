import type { ReviewRatingFilter, ReviewSort } from "./types";

export const REVIEWS_BASE_PATH = "/dashboard/seller/reviews";
export const DEFAULT_REVIEWS_SORT: ReviewSort = "latest";
export const DEFAULT_REVIEWS_RATING: ReviewRatingFilter = "all";

export const REVIEW_SORT_OPTIONS: { value: ReviewSort; label: string }[] = [
  { value: "latest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export const REVIEW_RATING_OPTIONS: {
  value: ReviewRatingFilter;
  label: string;
}[] = [
  { value: "all", label: "All ratings" },
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" },
];

export function parseReviewSort(
  value: string | null | undefined,
): ReviewSort {
  if (
    value &&
    REVIEW_SORT_OPTIONS.some((option) => option.value === value)
  ) {
    return value as ReviewSort;
  }

  return DEFAULT_REVIEWS_SORT;
}

export function parseReviewRating(
  value: string | null | undefined,
): ReviewRatingFilter {
  if (
    value &&
    REVIEW_RATING_OPTIONS.some((option) => option.value === value)
  ) {
    return value as ReviewRatingFilter;
  }

  return DEFAULT_REVIEWS_RATING;
}

export function parseReviewPage(value: string | null | undefined): number {
  const trimmed = value?.trim() ?? "";

  if (!/^[1-9]\d*$/.test(trimmed)) {
    return 1;
  }

  const page = Number(trimmed);
  return Number.isSafeInteger(page) ? page : 1;
}

export function buildReviewsHref(
  basePath: string,
  {
    q,
    rating,
    sort,
    page,
  }: {
    q: string;
    rating: ReviewRatingFilter;
    sort: ReviewSort;
    page: number;
  },
): string {
  const params = new URLSearchParams();
  const trimmedQuery = q.trim();

  if (trimmedQuery) {
    params.set("q", trimmedQuery);
  }

  if (rating !== DEFAULT_REVIEWS_RATING) {
    params.set("rating", rating);
  }

  if (sort !== DEFAULT_REVIEWS_SORT) {
    params.set("sort", sort);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function formatReviewDate(value: string): string {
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
