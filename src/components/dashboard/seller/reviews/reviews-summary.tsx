import { BarChart3, MessageSquare, Star, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import { RatingDistributionChart } from "./rating-distribution-chart";
import type { SellerReviewSummary } from "./types";

type ReviewsSummaryProps = {
  summary: SellerReviewSummary;
};

export function ReviewsSummary({ summary }: ReviewsSummaryProps) {
  const { totalReviews, averageRating, lowRatingCount } = summary;

  const cards = [
    {
      label: "Total reviews",
      value: totalReviews.toLocaleString("en-US"),
      icon: MessageSquare,
    },
    {
      label: "Average rating",
      value: totalReviews > 0 ? `${averageRating.toFixed(1)} / 5` : "—",
      icon: Star,
    },
    {
      label: "Low ratings",
      value: lowRatingCount.toLocaleString("en-US"),
      icon: TriangleAlert,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Card key={card.label} size="sm">
              <CardContent className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {card.label}
                  </p>
                  <p className="mt-0.5 truncate text-base font-semibold tracking-tight text-foreground">
                    {card.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <section
        aria-labelledby="seller-rating-distribution-heading"
        className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BarChart3 className="size-4" aria-hidden="true" />
            </span>
            <h2
              id="seller-rating-distribution-heading"
              className="text-lg font-semibold tracking-tight sm:text-xl"
            >
              Rating distribution
            </h2>
          </div>
          <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-xs">
            {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
          </Badge>
        </div>

        <div className="mt-5">
          <RatingDistributionChart
            data={summary.ratingDistribution}
            totalReviews={totalReviews}
          />
        </div>
      </section>
    </div>
  );
}
