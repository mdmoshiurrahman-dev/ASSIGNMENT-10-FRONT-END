import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SUMMARY_CARD_COUNT = 3;
const CHART_ROW_COUNT = 5;
const REVIEW_CARD_COUNT = 4;

export function ReviewsSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading reviews"
    >
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: SUMMARY_CARD_COUNT }, (_, index) => (
            <Card key={index} size="sm">
              <CardContent className="flex items-center gap-3">
                <Skeleton className="size-10 shrink-0 rounded-lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Skeleton className="size-8 shrink-0 rounded-lg" />
              <Skeleton className="h-6 w-44" />
            </div>
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>

          <div className="mt-5 flex h-[240px] flex-col justify-between py-2">
            {Array.from({ length: CHART_ROW_COUNT }, (_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="h-3 w-12 shrink-0" />
                <Skeleton
                  className="h-5 rounded-r-md"
                  style={{ width: `${70 - index * 11}%` }}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
          <Skeleton className="h-8 w-full rounded-lg lg:max-w-md lg:flex-1" />
          <div className="flex flex-col gap-2 min-[420px]:flex-row sm:w-auto">
            <Skeleton className="h-8 w-full rounded-lg sm:w-[150px]" />
            <Skeleton className="h-8 w-full rounded-lg sm:w-[170px]" />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {Array.from({ length: REVIEW_CARD_COUNT }, (_, index) => (
            <article
              key={index}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
            >
              <div className="flex gap-3">
                <Skeleton className="size-10 shrink-0 rounded-full" />

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1.5">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-40" />
                    </div>
                    <Skeleton className="h-3 w-20 shrink-0" />
                  </div>

                  <div className="mt-2 flex gap-0.5">
                    {Array.from({ length: 5 }, (_, star) => (
                      <Skeleton key={star} className="size-4 rounded-sm" />
                    ))}
                  </div>

                  <div className="mt-3 flex flex-col gap-2">
                    <Skeleton className="h-3.5 w-full" />
                    <Skeleton className="h-3.5 w-11/12" />
                    <Skeleton className="h-3.5 w-2/3" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
