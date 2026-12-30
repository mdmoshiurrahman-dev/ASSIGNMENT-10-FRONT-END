import Link from "next/link";
import { ArrowUpRight, Store, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StoreUpdateReviewDetailHeaderProps = {
  sellerId: string;
  className?: string;
};

export function StoreUpdateReviewDetailHeader({
  sellerId,
  className,
}: StoreUpdateReviewDetailHeaderProps) {
  const encodedSellerId = encodeURIComponent(sellerId);

  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <CardContent className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
            <Store className="size-6" aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Store update review
            </h1>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Check the changes the seller requested. Approve them to apply
              the changes to the store, or reject with a reason.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            nativeButton={false}
            render={<Link href={`/dashboard/admin/users/${encodedSellerId}`} />}
            variant="outline"
            size="sm"
            className="cursor-pointer rounded-full px-3"
          >
            <UserRound data-icon="inline-start" aria-hidden="true" />
            Profile
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </Button>

          <Button
            nativeButton={false}
            render={<Link href={`/sellers/${encodedSellerId}`} />}
            variant="outline"
            size="sm"
            className="cursor-pointer rounded-full px-3"
          >
            <ArrowUpRight data-icon="inline-start" aria-hidden="true" />
            Public profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
