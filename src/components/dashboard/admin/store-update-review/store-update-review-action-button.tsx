"use client";

import { ChevronRight, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

import type { StoreUpdateReviewStatus } from "./types";

type StoreUpdateReviewActionButtonProps = {
  storeName: string;
  status: StoreUpdateReviewStatus;
};

export function StoreUpdateReviewActionButton({
  storeName,
  status,
}: StoreUpdateReviewActionButtonProps) {
  const isPending = status === "pending";

  function handleClick() {
    toast.add({
      type: "info",
      description: isPending
        ? `Review for ${storeName} will be available once the review details view is connected.`
        : `Details for ${storeName} will be available once the review details view is connected.`,
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleClick}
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
