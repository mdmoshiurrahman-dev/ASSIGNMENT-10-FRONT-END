import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function FieldSkeleton({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={
        wide
          ? "flex flex-col gap-2 rounded-xl border border-border/60 bg-muted/20 p-4 sm:col-span-2"
          : "flex flex-col gap-2 rounded-xl border border-border/60 bg-muted/20 p-4"
      }
    >
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-3.5 w-full" />
      {wide ? <Skeleton className="h-3.5 w-4/5" /> : null}
    </div>
  );
}

export function StoreUpdateReviewDetailSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading store update request"
    >
      <Skeleton className="h-7 w-16" />

      <Card>
        <div className="flex flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <Skeleton className="size-12 rounded-2xl" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-6 w-56" />
              <Skeleton className="h-3.5 w-80 max-w-full" />
              <Skeleton className="h-3.5 w-64 max-w-full" />
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-32 rounded-full" />
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <Card>
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3.5 w-64" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldSkeleton />
              <FieldSkeleton />
              <FieldSkeleton wide />
              <FieldSkeleton wide />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3.5 w-56" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        </Card>
      </div>
    </div>
  );
}
