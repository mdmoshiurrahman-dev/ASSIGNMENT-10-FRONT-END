"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, MessageSquare, Pencil } from "lucide-react";
import { Rating, Star } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

import { formatDateTime } from "./purchase-detail-utils";
import type { PurchaseReview } from "./types";

const MAX_COMMENT_LENGTH = 1000;

const RATING_STYLES = {
  itemShapes: Star,
  activeFillColor: "#f59e0b",
  inactiveFillColor: "#e5e7eb",
};

type ReviewSectionProps = {
  orderId: string;
  productId: string;
  review: PurchaseReview | null;
};

type ReviewApiResponse = {
  success?: boolean;
  message?: string;
  data?: PurchaseReview;
};

export function ReviewSection({
  orderId,
  productId,
  review,
}: ReviewSectionProps) {
  const router = useRouter();
  const [savedReview, setSavedReview] = useState<PurchaseReview | null>(review);
  const [isEditing, setIsEditing] = useState(false);
  const [rating, setRating] = useState(review?.rating ?? 0);
  const [comment, setComment] = useState(review?.comment ?? "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function startEditing() {
    setRating(savedReview?.rating ?? 0);
    setComment(savedReview?.comment ?? "");
    setError("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setRating(savedReview?.rating ?? 0);
    setComment(savedReview?.comment ?? "");
    setError("");
    setIsEditing(false);
  }

  async function createReview() {
    const token = await getJwtTokenInClient();
    return fetcher(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/reviews`,
      token,
      "POST",
      {
        orderId,
        productId,
        rating,
        comment: comment.trim(),
      },
    );
  }

  async function updateReview(reviewId: string) {
    const token = await getJwtTokenInClient();
    return fetcher(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/reviews/${encodeURIComponent(reviewId)}`,
      token,
      "PATCH",
      {
        rating,
        comment: comment.trim(),
      },
    );
  }

  async function saveReview() {
    if (rating < 1) {
      setError("Select a star rating before you save.");
      return;
    }

    setError("");
    setIsSaving(true);
    try {
      const res = savedReview
        ? await updateReview(savedReview._id)
        : await createReview();
      const result = (await res.json().catch(() => null)) as
        | ReviewApiResponse
        | null;

      if (!res.ok || !result?.success || !result.data) {
        const message = result?.message || "Failed to save review.";
        setError(message);
        toast.add({
          type: "error",
          description: message,
        });
        return;
      }

      setSavedReview(result.data);
      setIsEditing(false);
      toast.add({
        type: "success",
        description: savedReview ? "Review updated." : "Review saved.",
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to save review:", error);
      const message = "Failed to save review.";
      setError(message);
      toast.add({
        type: "error",
        description: message,
      });
    } finally {
      setIsSaving(false);
    }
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

        {isEditing || !savedReview ? null : (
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
              disabled={isSaving}
              className="rounded-lg font-semibold"
            >
              {isSaving ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : null}
              Save Review
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={cancelEditing}
              disabled={isSaving}
              className="rounded-lg"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : savedReview ? (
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
      ) : (
        <div className="mt-4 flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">
            You have not reviewed this product yet.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={startEditing}
            className="rounded-lg"
          >
            <Pencil aria-hidden="true" />
            Write a Review
          </Button>
        </div>
      )}
    </section>
  );
}
