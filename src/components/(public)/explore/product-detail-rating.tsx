"use client";

import { Star } from "lucide-react";

import type { ProductDetailReview } from "./product-detail-types";
import { getReviewSummary } from "./product-detail-utils";

type ProductDetailRatingProps = {
  reviews: ProductDetailReview[];
};

export function ProductDetailRating({ reviews }: ProductDetailRatingProps) {
  const { averageRating, reviewCount } = getReviewSummary(reviews);

  return (
    <span className="inline-flex items-center gap-1.5">
      <Star
        className="size-4 fill-amber-400 text-amber-400"
        aria-hidden="true"
      />
      <span className="font-semibold">{averageRating.toFixed(1)}</span>
      <span className="text-muted-foreground">
        ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
      </span>
    </span>
  );
}
