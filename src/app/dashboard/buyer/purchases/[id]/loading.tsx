import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function BuyerPurchaseDetailsLoading() {
  return (
    <div
      className="flex flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading purchase details"
    >
      <div className="flex flex-col gap-3">
        <Skeleton className="h-8 w-44" />
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>
        <Skeleton className="h-4 w-56" />
      </div>

      <Card>
        <div className="flex flex-col gap-4 px-4 sm:flex-row sm:gap-5">
          <Skeleton className="size-28 shrink-0 rounded-xl" />
          <div className="flex flex-1 flex-col gap-3">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-64 max-w-full" />
            <Skeleton className="h-4 w-52" />
            <Skeleton className="h-7 w-40" />
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-56 w-full rounded-2xl" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>

      <Skeleton className="h-36 w-full rounded-2xl" />
      <Skeleton className="h-64 w-full rounded-2xl" />
    </div>
  );
}
