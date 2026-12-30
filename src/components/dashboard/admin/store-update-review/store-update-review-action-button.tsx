import Link from "next/link";
import { ChevronRight, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { STORE_UPDATE_REVIEW_BASE_PATH } from "./store-update-review-utils";
import type { StoreUpdateReviewStatus } from "./types";

type StoreUpdateReviewActionButtonProps = {
  requestId: string;
  storeName: string;
  status: StoreUpdateReviewStatus;
};

export function StoreUpdateReviewActionButton({
  requestId,
  storeName,
  status,
}: StoreUpdateReviewActionButtonProps) {
  const isPending = status === "pending";
  const href = `${STORE_UPDATE_REVIEW_BASE_PATH}/${encodeURIComponent(requestId)}`;

  return (
    <Button
      nativeButton={false}
      render={<Link href={href} />}
      variant="outline"
      size="sm"
      aria-label={
        isPending
          ? `Review store update request from ${storeName}`
          : `View store update request from ${storeName}`
      }
      className={cn(
        "cursor-pointer rounded-full px-3 text-xs",
        isPending && "bg-primary/10 text-primary",
      )}
    >
      {isPending ? <Eye data-icon="inline-start" aria-hidden="true" /> : null}
      {isPending ? "Review" : "View"}
      {!isPending ? (
        <ChevronRight data-icon="inline-end" aria-hidden="true" />
      ) : null}
    </Button>
  );
}
