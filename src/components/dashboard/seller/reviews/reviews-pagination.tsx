import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { buildReviewsHref } from "./reviews-utils";
import type { ReviewsMeta, ReviewRatingFilter, ReviewSort } from "./types";

type ReviewsPaginationProps = {
  meta: ReviewsMeta;
  q: string;
  rating: ReviewRatingFilter;
  sort: ReviewSort;
  basePath: string;
};

export function ReviewsPagination({
  meta,
  q,
  rating,
  sort,
  basePath,
}: ReviewsPaginationProps) {
  const { totalCount, currentPage, totalPages, pageSize } = meta;

  if (totalCount <= 0 || pageSize <= 0) {
    return null;
  }

  const activePage = Math.min(
    Math.max(currentPage, 1),
    Math.max(totalPages, 1),
  );
  const startItem = (activePage - 1) * pageSize + 1;
  const endItem = Math.min(activePage * pageSize, totalCount);
  const isPreviousDisabled = activePage <= 1;
  const isNextDisabled = activePage >= totalPages;

  const previousHref = buildReviewsHref(basePath, {
    q,
    rating,
    sort,
    page: activePage - 1,
  });
  const nextHref = buildReviewsHref(basePath, {
    q,
    rating,
    sort,
    page: activePage + 1,
  });

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Showing {startItem}–{endItem} of {totalCount}{" "}
        {totalCount === 1 ? "review" : "reviews"}
      </p>

      <nav aria-label="Reviews pagination">
        <div className="flex items-center justify-center gap-2 sm:justify-end">
          {isPreviousDisabled ? (
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft data-icon="inline-start" aria-hidden="true" />
              Previous
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={previousHref} />}
            >
              <ChevronLeft data-icon="inline-start" aria-hidden="true" />
              Previous
            </Button>
          )}

          {isNextDisabled ? (
            <Button variant="outline" size="sm" disabled>
              Next
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={nextHref} />}
            >
              Next
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
        </div>
      </nav>
    </div>
  );
}
