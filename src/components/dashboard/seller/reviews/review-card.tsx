import { MessageSquare, Star } from "lucide-react";

import { cn } from "@/lib/cn";

import { formatReviewDate } from "./reviews-utils";
import type { SellerReviewItem } from "./types";

type ReviewCardProps = {
  review: SellerReviewItem;
};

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
  const roundedRating = Math.round(Math.max(0, Math.min(5, rating)));

  return (
    <span
      role="img"
      aria-label={`Rated ${roundedRating} out of 5`}
      className={cn("flex gap-0.5", className)}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={cn(
            "size-4 shrink-0",
            index < roundedRating
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/25",
          )}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary ring-1 ring-primary/10">
          {getInitials(review.reviewer.name)}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold">
                {review.reviewer.name}
              </h3>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MessageSquare
                  className="size-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{review.product.title}</span>
              </p>
            </div>
            <time
              dateTime={review.createdAt}
              className="shrink-0 text-xs text-muted-foreground"
            >
              {formatReviewDate(review.createdAt)}
            </time>
          </div>

          <StarRating rating={review.rating} className="mt-2" />

          <p className="mt-2 text-sm leading-6 break-words whitespace-pre-line text-muted-foreground">
            {review.comment || "No comment provided."}
          </p>
        </div>
      </div>
    </article>
  );
}
