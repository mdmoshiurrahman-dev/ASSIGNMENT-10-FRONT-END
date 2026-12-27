"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import { MessageSquareQuote, Send } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { useSession } from "@/lib/auth-client";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import Image from "next/image";

export type MarketplaceReview = {
  id: string;
  name: string;
  image: string | null;
  comment: string;
  createdAt?: string;
};

type CustomerReviewsProps = {
  initialReviews?: MarketplaceReview[];
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function CustomerReviews({
  initialReviews = [],
}: CustomerReviewsProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [reviews, setReviews] = useState<MarketplaceReview[]>(initialReviews);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [isPaused, setIsPaused] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true,
  });

  useEffect(() => {
    if (!emblaApi || isPaused) return;

    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 1500);

    return () => clearInterval(timer);
  }, [emblaApi, isPaused]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!session?.user) {
      router.push("/login");
      return;
    }

    const trimmed = comment.trim();
    if (!trimmed || submitting) return;

    setSubmitting(true);
    try {
      const token = await getJwtTokenInClient();
      if (!token) {
        router.push("/login");
        return;
      }

      const res = await fetch(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/marketplace-reviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ comment: trimmed }),
        },
      );

      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
        data?: MarketplaceReview;
      };

      if (!res.ok || !json.success || !json.data) {
        toast.add({
          title: "Could not submit review",
          description: json.message ?? "Please try again.",
          type: "error",
        });
        return;
      }

      setReviews((prev) => [json.data!, ...prev]);
      setComment("");
      toast.add({
        title: "Review posted",
        description: json.message ?? "Thank you for sharing your experience!",
        type: "success",
      });
    } catch {
      toast.add({
        title: "Could not submit review",
        description: "Network error. Please try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-t border-border/60 bg-muted/30 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <MessageSquareQuote className="size-3.5" aria-hidden="true" />
              Community Feedback
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              What Our Users Say
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Real experiences from creators and buyers using PixelMart.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                session?.user
                  ? "Share your experience with PixelMart..."
                  : "Sign in to share your experience..."
              }
              aria-label="Share your experience with PixelMart"
              maxLength={280}
              className="h-10 flex-1 rounded-lg border border-border bg-background px-3.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <Button
              type="submit"
              disabled={submitting}
              className="h-10 shrink-0 gap-1.5"
            >
              <Send className="size-4" aria-hidden="true" />
              <span>{submitting ? "Posting..." : "Post"}</span>
            </Button>
          </form>
        </div>

        <div
          className="mt-10 overflow-hidden"
          ref={emblaRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="-ml-5 flex">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="min-w-0 flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  <div className="mt-5 flex items-center gap-3 border-t border-border/60 pt-4">
                    {review.image ? (
                      <Image
                        width={100}
                        height={100}
                        src={review.image}
                        alt={review.name}
                        className="size-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {getInitials(review.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {review.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PixelMart Member
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
