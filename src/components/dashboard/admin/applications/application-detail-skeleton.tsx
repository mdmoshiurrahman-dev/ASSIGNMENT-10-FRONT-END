import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function FieldSkeleton() {
  return (
    <div className="flex flex-col gap-1.5">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-3.5 w-32" />
    </div>
  );
}

export function ApplicationDetailSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading seller application details"
    >
      <Skeleton className="h-7 w-40" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto_auto]">
        <Card className="lg:col-start-1 lg:row-start-1">
          <div className="flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Skeleton className="size-14 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-3.5 w-52" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>

            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </Card>

        <Card className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start">
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-48" />
            </div>

            <div className="flex flex-col gap-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>

            <Skeleton className="h-3 w-56" />
          </div>
        </Card>

        <Card className="lg:col-start-1 lg:row-start-2">
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-56" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldSkeleton />
              <FieldSkeleton />
              <div className="sm:col-span-2">
                <FieldSkeleton />
              </div>
              <div className="sm:col-span-2">
                <FieldSkeleton />
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-start-1 lg:row-start-3">
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-56" />
            </div>

            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-full" />
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FieldSkeleton />
              </div>
              <FieldSkeleton />
              <FieldSkeleton />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
