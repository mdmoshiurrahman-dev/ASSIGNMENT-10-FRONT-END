import { getEffectivePrice } from "@/lib/product-price";

import type { ProductDetail, ProductDetailReview } from "./product-detail-types";

export { getEffectivePrice };

export function getReviewSummary(reviews: ProductDetailReview[]) {
  if (reviews.length === 0) {
    return { averageRating: 0, reviewCount: 0 };
  }

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);

  return {
    averageRating: totalRating / reviews.length,
    reviewCount: reviews.length,
  };
}

export function formatPrice(amount: number) {
  return `৳${amount.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function formatFileSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "Not provided";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toLocaleString("en-US", {
    maximumFractionDigits: value >= 10 ? 0 : 1,
  })} ${units[unitIndex]}`;
}

function parseDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatLongDate(value: string) {
  const date = parseDate(value);

  if (!date) return "Not provided";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatShortDate(value: string) {
  const date = parseDate(value);

  if (!date) return "Not provided";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getDiscountPercent(
  product: Pick<ProductDetail, "regularPrice" | "discountPrice">,
) {
  if (
    product.discountPrice === null ||
    product.discountPrice <= 0 ||
    product.regularPrice <= 0
  ) {
    return null;
  }

  return Math.round((product.discountPrice / product.regularPrice) * 100);
}
