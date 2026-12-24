import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function SidebarCardSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <Card>
      <div className="flex flex-col gap-4 px-4">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-3 w-44" />
        </div>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3.5 w-32" />
          </div>
        ))}
      </div>
    </Card>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading product details"
    >
      <Skeleton className="h-7 w-36" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <div className="flex flex-col gap-4 px-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-7 w-64 max-w-full" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <div className="flex gap-4">
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex flex-col gap-4 px-4">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-64" />
              </div>
              <Skeleton className="aspect-video w-full rounded-xl" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Skeleton className="aspect-video w-full rounded-lg" />
                <Skeleton className="aspect-video w-full rounded-lg" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex flex-col gap-4 px-4">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-56" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-4/5" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-3/4" />
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <SidebarCardSkeleton rows={2} />
          <SidebarCardSkeleton rows={2} />
          <SidebarCardSkeleton rows={4} />
        </div>
      </div>
    </div>
  );
}
