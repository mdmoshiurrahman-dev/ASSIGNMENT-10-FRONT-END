import { ClipboardCheck, X } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import type { StoreUpdateReviewStatus } from "./types";

type StoreUpdateReviewEmptyStateProps = {
  status: StoreUpdateReviewStatus;
  search: string;
  clearSearchHref: string;
};

export function StoreUpdateReviewEmptyState({
  status,
  search,
  clearSearchHref,
}: StoreUpdateReviewEmptyStateProps) {
  const hasSearch = search.trim().length > 0;
  const isPending = status === "pending";

  const title = hasSearch
    ? "No store update requests found"
    : isPending
      ? "No pending store updates"
      : "No rejected store updates";

  const description = hasSearch
    ? `No ${isPending ? "pending" : "rejected"} requests match "${search}". Try a different seller name, email, or store name.`
    : isPending
      ? "You're all caught up. New Seller store update requests will appear here, oldest first."
      : "Store update requests rejected by admins will appear here for reference.";

  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:py-16">
        <span
          className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"
          aria-hidden="true"
        >
          <ClipboardCheck className="size-6" />
        </span>
        <div className="flex max-w-md flex-col gap-1.5">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {hasSearch ? (
          <Button
            nativeButton={false}
            render={<Link href={clearSearchHref} scroll={false} />}
            variant="outline"
            size="sm"
            className="mt-1 cursor-pointer"
          >
            <X data-icon="inline-start" aria-hidden="true" />
            Clear search
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
