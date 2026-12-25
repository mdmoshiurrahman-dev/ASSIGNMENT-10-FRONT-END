"use client";

import { useRef, useState } from "react";
import { BadgeCheck, MessageSquare, ShieldCheck, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/cn";

import type { ProductDetailReview } from "./product-detail-types";
import { formatShortDate } from "./product-detail-utils";

const REVIEWS_PER_PAGE = 6;

type PaginationRangeItem = number | "ellipsis";

type ProductDetailReviewsProps = {
  averageRating: number;
  reviewCount: number;
  reviews: ProductDetailReview[];
};

function getPaginationRange(
  currentPage: number,
  totalPages: number,
): PaginationRangeItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "U";

  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function StarRating({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  const clampedRating = Math.max(0, Math.min(5, rating));

  return (
    <span
      role='img'
      aria-label={`Rated ${clampedRating.toFixed(1)} out of 5`}
      className={cn("relative inline-flex w-max", className)}
    >
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className="size-4 shrink-0 text-muted-foreground/25"
          />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden"
        style={{ width: `${(clampedRating / 5) * 100}%` }}
        aria-hidden="true"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className="size-4 shrink-0 fill-amber-400 text-amber-400"
          />
        ))}
      </span>
    </span>
  );
}

export function ProductDetailReviews({
  averageRating,
  reviewCount,
  reviews,
}: ProductDetailReviewsProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(reviews.length / REVIEWS_PER_PAGE);
  const activePage = Math.min(
    Math.max(currentPage, 1),
    Math.max(totalPages, 1),
  );
  const startIndex = (activePage - 1) * REVIEWS_PER_PAGE;
  const visibleReviews = reviews.slice(
    startIndex,
    startIndex + REVIEWS_PER_PAGE,
  );
  const pageRange = getPaginationRange(activePage, totalPages);
  const isPreviousDisabled = activePage <= 1;
  const isNextDisabled = activePage >= totalPages;
  const firstItem = totalPages > 0 ? startIndex + 1 : 0;
  const lastItem = Math.min(startIndex + REVIEWS_PER_PAGE, reviews.length);

  function changePage(page: number) {
    const nextPage = Math.min(Math.max(page, 1), Math.max(totalPages, 1));

    if (nextPage === activePage) return;

    setCurrentPage(nextPage);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      aria-labelledby="product-reviews-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageSquare className="size-4" aria-hidden="true" />
          </span>
          <h2
            id="product-reviews-heading"
            className="text-lg font-semibold tracking-tight sm:text-xl"
          >
            Reviews
          </h2>
        </div>
        <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-xs">
          {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
        </Badge>
      </div>

      <div className="mt-5 flex flex-col gap-4 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-3xl leading-none font-bold tracking-tight">
              {averageRating.toFixed(1)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">out of 5</p>
          </div>
          <div>
            <StarRating rating={averageRating} />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Based on {reviewCount} verified{" "}
              {reviewCount === 1 ? "review" : "reviews"}
            </p>
          </div>
        </div>

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300">
          <BadgeCheck className="size-3.5" aria-hidden="true" />
          Verified buyers only
        </div>
      </div>

      {visibleReviews.length > 0 ? (
        <div ref={listRef} className="mt-5 scroll-mt-24 space-y-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="rounded-xl border border-border/80 bg-background/60 p-4"
            >
              <div className="flex gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary ring-1 ring-primary/10">
                  {getInitials(review.authorName)}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold">
                        {review.authorName}
                      </h3>
                      {review.isVerifiedPurchase ? (
                        <Badge
                          variant="secondary"
                          className="h-5 rounded-full px-2 text-[10px] font-medium"
                        >
                          <BadgeCheck aria-hidden="true" />
                          Verified Buyer
                        </Badge>
                      ) : null}
                    </div>
                    <time
                      dateTime={review.createdAt}
                      className="text-xs text-muted-foreground"
                    >
                      {formatShortDate(review.createdAt)}
                    </time>
                  </div>

                  <StarRating rating={review.rating} className="mt-2" />

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {review.comment}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-10 text-center">
          <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <MessageSquare className="size-5" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-sm font-semibold">No reviews yet</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Verified buyers will be able to share their experience here after
            purchasing this product.
          </p>
        </div>
      )}

      {totalPages > 1 ? (
        <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            Showing {firstItem}–{lastItem} of {reviews.length} reviews
          </p>

          <Pagination
            aria-label="Product reviews pagination"
            className="mx-0 w-full justify-center sm:w-auto sm:justify-end"
          >
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#reviews"
                  onClick={(event) => {
                    event.preventDefault();
                    changePage(activePage - 1);
                  }}
                  aria-disabled={isPreviousDisabled}
                  tabIndex={isPreviousDisabled ? -1 : undefined}
                  className={cn(
                    isPreviousDisabled && "pointer-events-none opacity-50",
                  )}
                />
              </PaginationItem>

              {pageRange.map((item, index) =>
                item === "ellipsis" ? (
                  <PaginationItem key={`ellipsis-${index}`}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={item}>
                    <PaginationLink
                      href="#reviews"
                      isActive={item === activePage}
                      onClick={(event) => {
                        event.preventDefault();
                        changePage(item);
                      }}
                      aria-label={`Go to reviews page ${item}`}
                    >
                      {item}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}

              <PaginationItem>
                <PaginationNext
                  href="#reviews"
                  onClick={(event) => {
                    event.preventDefault();
                    changePage(activePage + 1);
                  }}
                  aria-disabled={isNextDisabled}
                  tabIndex={isNextDisabled ? -1 : undefined}
                  className={cn(
                    isNextDisabled && "pointer-events-none opacity-50",
                  )}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      ) : null}

      <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
        <ShieldCheck
          className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
        Reviews are limited to buyers with a verified paid order for this
        product.
      </p>
    </section>
  );
}
