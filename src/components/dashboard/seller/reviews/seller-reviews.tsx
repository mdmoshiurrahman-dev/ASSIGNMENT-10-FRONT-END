import { ReviewCard } from "./review-card";
import { ReviewsEmpty } from "./reviews-empty";
import { ReviewsPagination } from "./reviews-pagination";
import { ReviewsSummary } from "./reviews-summary";
import { ReviewsToolbar } from "./reviews-toolbar";
import {
  DEFAULT_REVIEWS_RATING,
  DEFAULT_REVIEWS_SORT,
  parseReviewPage,
  parseReviewRating,
  parseReviewSort,
  REVIEWS_BASE_PATH,
} from "./reviews-utils";
import type {
  ReviewsMeta,
  SellerReviewItem,
  SellerReviewSummary,
} from "./types";

export type SellerReviewsProps = {
  searchParams: Record<string, string | string[] | undefined>;
  summary: SellerReviewSummary;
  summaryError?: string | null;
  items: SellerReviewItem[];
  meta: ReviewsMeta;
  reviewsError?: string | null;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export function SellerReviews({
  searchParams,
  summary,
  summaryError,
  items,
  meta,
  reviewsError,
}: SellerReviewsProps) {
  const q = getQueryValue(searchParams.q).trim();
  const rating = parseReviewRating(getQueryValue(searchParams.rating));
  const sort = parseReviewSort(getQueryValue(searchParams.sort));
  const page = parseReviewPage(getQueryValue(searchParams.page));

  const hasFilters =
    Boolean(q) ||
    rating !== DEFAULT_REVIEWS_RATING ||
    sort !== DEFAULT_REVIEWS_SORT;

  return (
    <div className="flex flex-col gap-4">
      {summaryError ? (
        <p className="text-sm text-destructive">{summaryError}</p>
      ) : null}

      <ReviewsSummary summary={summary} />

      <ReviewsToolbar
        q={q}
        rating={rating}
        sort={sort}
        basePath={REVIEWS_BASE_PATH}
      />

      {reviewsError ? (
        <p className="text-sm text-destructive">{reviewsError}</p>
      ) : null}

      {items.length === 0 ? (
        <ReviewsEmpty hasFilters={hasFilters} basePath={REVIEWS_BASE_PATH} />
      ) : (
        <>
          <div className="flex flex-col gap-3">
            {items.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <ReviewsPagination
            meta={meta}
            q={q}
            rating={rating}
            sort={sort}
            basePath={REVIEWS_BASE_PATH}
          />
        </>
      )}
    </div>
  );
}
