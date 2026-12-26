"use client";

import { useState } from "react";
import { MessageSquare, Pencil } from "lucide-react";
import { Rating, Star } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import { formatDateTime } from "./purchase-detail-utils";
import type { PurchaseReview } from "./types";

const MAX_COMMENT_LENGTH = 1000;

const RATING_STYLES = {
  itemShapes: Star,
  activeFillColor: "#f59e0b",
  inactiveFillColor: "#e5e7eb",
};

type ReviewSectionProps = {
  review: PurchaseReview;
};

export function ReviewSection({ review }: ReviewSectionProps) {
  const [savedReview, setSavedReview] = useState(review);
  const [isEditing, setIsEditing] = useState(false);
  const [rating, setRating] = useState(review.rating);
  const [comment, setComment] = useState(review.comment);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  function startEditing() {
    setRating(savedReview.rating);
    setComment(savedReview.comment);
    setError("");
    setStatusMessage("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setRating(savedReview.rating);
    setComment(savedReview.comment);
    setError("");
    setIsEditing(false);
  }

  function saveReview() {
    if (rating < 1) {
      setError("Select a star rating before you save.");
      return;
    }

    // TODO: Send the review to the review API when it is ready.
    setSavedReview({
      ...savedReview,
      rating,
      comment: comment.trim(),
      updatedAt: new Date().toISOString(),
    });
    setIsEditing(false);
    setError("");
    setStatusMessage("Review saved.");
  }

  return (
    <section
      aria-labelledby="review-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageSquare className="size-4" aria-hidden="true" />
          </span>
          <h2
            id="review-heading"
            className="text-base font-semibold tracking-tight sm:text-lg"
          >
            Your Review
          </h2>
        </div>

        {isEditing ? null : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={startEditing}
            className="rounded-lg"
          >
            <Pencil aria-hidden="true" />
            Edit Review
          </Button>
        )}
      </div>

      {isEditing ? (
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <p id="review-rating-label" className="text-sm font-medium">
              Rating
            </p>
            <Rating
              value={rating}
              onChange={(value: number) => {
                setRating(value);
                if (error) setError("");
              }}
              isRequired
              visibleLabelId="review-rating-label"
              itemStyles={RATING_STYLES}
              style={{ maxWidth: 160 }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="review-comment" className="text-sm font-medium">
              Comment
            </label>
            <Textarea
              id="review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={MAX_COMMENT_LENGTH}
              placeholder="Share your experience with this product..."
              className="min-h-24 rounded-xl"
            />
            <p className="text-right text-xs text-muted-foreground">
              {comment.length}/{MAX_COMMENT_LENGTH}
            </p>
          </div>

          {error ? (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={saveReview}
              className="rounded-lg font-semibold"
            >
              Save Review
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={cancelEditing}
              className="rounded-lg"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          <Rating
            value={savedReview.rating}
            readOnly
            itemStyles={RATING_STYLES}
            style={{ maxWidth: 140 }}
          />
          <p className="text-sm leading-6 whitespace-pre-line text-muted-foreground">
            {savedReview.comment || "No comment added."}
          </p>
          <p className="text-xs text-muted-foreground">
            Last updated {formatDateTime(savedReview.updatedAt)}
          </p>
        </div>
      )}

      {statusMessage ? (
        <p
          aria-live="polite"
          className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400"
        >
          {statusMessage}
        </p>
      ) : null}

      <p className="mt-4 border-t border-border/70 pt-3 text-xs text-muted-foreground">
        This review is saved on this page only until the review API is ready.
      </p>
    </section>
  );
}
