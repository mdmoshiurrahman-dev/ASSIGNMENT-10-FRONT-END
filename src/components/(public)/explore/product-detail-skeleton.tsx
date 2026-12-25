import { Skeleton } from "@/components/ui/skeleton";

export function ProductDetailSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10"
      role="status"
      aria-label="Loading product details"
    >
      <span className="sr-only">Loading product details...</span>

      <div className="mb-6 flex items-center gap-2">
        <Skeleton className="h-7 w-32 rounded-lg" />
        <Skeleton className="hidden h-4 w-4 rounded-full sm:block" />
        <Skeleton className="hidden h-4 w-20 sm:block" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:items-start lg:gap-x-10 lg:gap-y-8 xl:gap-x-12">
        <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
          <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
          <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="aspect-[16/10] rounded-xl" />
            ))}
          </div>
        </div>

        <div className="order-2 lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <Skeleton className="h-6 w-20 rounded-full" />

            <div className="mt-4 space-y-2.5">
              <Skeleton className="h-8 w-11/12" />
              <Skeleton className="h-8 w-3/5" />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>

            <div className="mt-5 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-2/3" />
            </div>

            <div className="mt-6 rounded-xl border border-border p-4">
              <Skeleton className="h-3 w-14" />
              <div className="mt-3 flex items-baseline gap-2.5">
                <Skeleton className="h-8 w-28" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="mt-3 h-3 w-48" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Skeleton className="h-[68px] rounded-xl" />
              <Skeleton className="h-[68px] rounded-xl" />
            </div>

            <Skeleton className="mt-4 h-3.5 w-44" />

            <div className="my-5 h-px w-full bg-border" />

            <div className="flex gap-2.5">
              <Skeleton className="h-11 flex-1 rounded-xl" />
              <Skeleton className="h-11 w-28 rounded-xl" />
            </div>
            <Skeleton className="mx-auto mt-3 h-3 w-56" />

            <div className="mt-6 space-y-2.5">
              <Skeleton className="h-3 w-12" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 5 }, (_, index) => (
                  <Skeleton
                    key={index}
                    className="h-7 w-16 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="order-3 min-w-0 lg:col-start-1 lg:row-start-2">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2.5">
              <Skeleton className="size-8 rounded-lg" />
              <Skeleton className="h-6 w-44" />
            </div>
            <div className="mt-5 space-y-2.5">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-10/12" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>

        <div className="order-4 min-w-0 lg:col-start-1 lg:row-start-3">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Skeleton className="size-8 rounded-lg" />
                <Skeleton className="h-6 w-24" />
              </div>
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>

            <Skeleton className="mt-5 h-[88px] w-full rounded-xl" />

            <div className="mt-5 space-y-3">
              {Array.from({ length: 2 }, (_, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border/80 p-4"
                >
                  <div className="flex gap-3">
                    <Skeleton className="size-10 shrink-0 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-4/5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Skeleton className="mt-4 h-3 w-3/4" />
          </div>
        </div>
      </div>
    </div>
  );
}
