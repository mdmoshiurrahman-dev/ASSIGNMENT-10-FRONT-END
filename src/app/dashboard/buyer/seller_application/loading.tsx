import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function FieldSkeleton({ tall = false }: { tall?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-3.5 w-28" />
      <Skeleton className={tall ? "h-24 w-full rounded-lg" : "h-10 w-full rounded-lg"} />
    </div>
  );
}

export default function SellerApplicationSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading Seller application"
    >
      <div className="flex flex-col gap-2">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="h-3.5 w-72" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Card>
          <div className="flex flex-col gap-5 px-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-3.5 w-64" />
              </div>
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>

            <Skeleton className="h-11 w-full rounded-lg" />

            <div className="flex flex-col gap-5">
              <FieldSkeleton />
              <FieldSkeleton tall />
              <FieldSkeleton />
              <FieldSkeleton tall />
              <FieldSkeleton />
              <FieldSkeleton />
              <div className="flex items-center gap-2">
                <Skeleton className="size-4 rounded-[4px]" />
                <Skeleton className="h-3.5 w-56" />
              </div>
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          </div>
        </Card>

        <Card className="lg:self-start">
          <div className="flex flex-col gap-4 px-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-44" />
            </div>

            <div className="flex flex-col gap-4">
              {[0, 1, 2].map((item) => (
                <div key={item} className="flex gap-3">
                  <Skeleton className="mt-0.5 size-2.5 rounded-full" />
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-3.5 w-20" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

