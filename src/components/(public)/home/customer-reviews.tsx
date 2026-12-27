"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import { MessageSquareQuote, Send } from "lucide-react";

import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

type MarketplaceReview = {
  id: string;
  name: string;
  image: string | null;
  comment: string;
};

const INITIAL_REVIEWS: MarketplaceReview[] = [
  {
    id: "rev-1",
    name: "Arif Rahman",
    image: null,
    comment:
      "Cleanest digital marketplace I have used. Finding Next.js templates and downloading them right after checkout was effortless.",
  },
  {
    id: "rev-2",
    name: "Nadia Islam",
    image: null,
    comment:
      "As a seller, getting approved and tracking my sales in one dashboard saves so much time. The 90% payout split is super fair.",
  },
  {
    id: "rev-3",
    name: "Tariq Hasan",
    image: null,
    comment:
      "Every UI kit I bought matched the preview images. Knowing products are reviewed before going live gives real peace of mind.",
  },
  {
    id: "rev-4",
    name: "Sumaiya Akter",
    image: null,
    comment:
      "Search and filters make it fast to narrow down by price and file type. Already bookmarked three creators for future projects.",
  },
  {
    id: "rev-5",
    name: "Mahmudul Karim",
    image: null,
    comment:
      "Secure download links and clear order history mean I never lose access to assets I paid for. Great experience overall.",
  },
  {
    id: "rev-6",
    name: "Farhana Chowdhury",
    image: null,
    comment:
      "Dark mode looks sharp, pages load fast, and the checkout flow is straightforward. Excited to see more creators join.",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function CustomerReviews() {
  const router = useRouter();
  const { data: session } = useSession();
  const [reviews, setReviews] = useState<MarketplaceReview[]>(INITIAL_REVIEWS);
  const [comment, setComment] = useState("");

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!session?.user) {
      router.push("/login");
      return;
    }

    const trimmed = comment.trim();
    if (!trimmed) return;

    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        name: session.user.name || "PixelMart User",
        image: session.user.image ?? null,
        comment: trimmed,
      },
      ...prev,
    ]);
    setComment("");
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
            <Button type="submit" className="h-10 shrink-0 gap-1.5">
              <Send className="size-4" aria-hidden="true" />
              <span>Post</span>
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
                      <img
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
