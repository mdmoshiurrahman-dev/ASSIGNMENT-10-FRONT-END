"use client";

import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { cn } from "@/lib/utils";

import { STORE_UPDATE_REVIEW_BASE_PATH } from "../store-update-review-utils";
import type { StoreUpdateReviewDetailStatus } from "./types";
import { StoreUpdateReviewRejectionCard } from "./store-update-review-rejection-card";

export const STORE_UPDATE_REJECTION_REASON_MAX_LENGTH = 500;

type ApproveStoreUpdateResponse = {
  success?: boolean;
  message?: string;
};

type StoreUpdateReviewReviewPanelProps = {
  requestId: string;
  status: StoreUpdateReviewDetailStatus;
  rejectionReason: string | null;
  className?: string;
};

export function StoreUpdateReviewReviewPanel({
  requestId,
  status,
  rejectionReason,
  className,
}: StoreUpdateReviewReviewPanelProps) {
  const router = useRouter();
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reasonDraft, setReasonDraft] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);
  const [rejectError, setRejectError] = useState<string | null>(null);
  const [approveError, setApproveError] = useState<string | null>(null);
  const [isApproving, setIsApproving] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);

  function handleApproveOpenChange(open: boolean) {
    setApproveOpen(open);
    if (!open) {
      setApproveError(null);
    }
  }

  function handleRejectOpenChange(open: boolean) {
    setRejectOpen(open);
    if (!open) {
      setReasonError(null);
      setRejectError(null);
    }
  }

  function handleOpenApprove() {
    setApproveError(null);
    setApproveOpen(true);
  }

  function handleOpenReject() {
    setReasonDraft("");
    setReasonError(null);
    setRejectError(null);
    setRejectOpen(true);
  }

  async function handleApprove() {
    setIsApproving(true);
    setApproveError(null);

    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        setApproveError("Your session has expired. Please sign in again.");
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/store-update-requests/${encodeURIComponent(requestId)}/approve`,
        token,
        "POST",
      );

      const data = (await res.json().catch(() => null)) as
        | ApproveStoreUpdateResponse
        | null;

      if (!res.ok || !data?.success) {
        setApproveError(
          data?.message || "Failed to approve store update. Please try again.",
        );
        return;
      }

      toast.add({
        type: "success",
        description: "Store update approved. The changes are applied.",
      });
      setApproveOpen(false);
      router.push(STORE_UPDATE_REVIEW_BASE_PATH);
      router.refresh();
    } catch (error) {
      console.error("Failed to approve store update request:", error);
      setApproveError("Failed to approve store update. Please try again.");
    } finally {
      setIsApproving(false);
    }
  }

  async function handleReject() {
    const trimmedReason = reasonDraft.trim();

    if (!trimmedReason) {
      setReasonError("Rejection reason is required.");
      return;
    }

    if (trimmedReason.length > STORE_UPDATE_REJECTION_REASON_MAX_LENGTH) {
      setReasonError(
        `Rejection reason must be ${STORE_UPDATE_REJECTION_REASON_MAX_LENGTH} characters or less.`,
      );
      return;
    }

    setIsRejecting(true);
    setRejectError(null);

    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        setRejectError("Your session has expired. Please sign in again.");
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/store-update-requests/${encodeURIComponent(requestId)}/reject`,
        token,
        "POST",
        { rejectionReason: trimmedReason },
      );

      const data = (await res.json().catch(() => null)) as
        | ApproveStoreUpdateResponse
        | null;

      if (!res.ok || !data?.success) {
        setRejectError(
          data?.message || "Failed to reject store update. Please try again.",
        );
        return;
      }

      toast.add({
        type: "success",
        description: "Store update request rejected.",
      });
      setRejectOpen(false);
      setReasonDraft("");
      setReasonError(null);
      router.push(STORE_UPDATE_REVIEW_BASE_PATH);
      router.refresh();
    } catch (error) {
      console.error("Failed to reject store update request:", error);
      setRejectError("Failed to reject store update. Please try again.");
    } finally {
      setIsRejecting(false);
    }
  }

  if (status === "approved") {
    return (
      <Card
        className={cn(
          "border-[#059669]/20 bg-[#ECFDF5]/60 ring-[#059669]/15 dark:border-[#34D399]/20 dark:bg-[#064E3B]/20",
          className,
        )}
      >
        <CardContent className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#059669]/10 text-[#059669] dark:text-[#34D399]">
            <Check className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Request approved</h2>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              This store update is approved. The requested changes are applied
              to the store.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const isRejected = status === "rejected";

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {isRejected ? (
        <StoreUpdateReviewRejectionCard reason={rejectionReason} />
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Review decision</CardTitle>
          <CardDescription>
            {isRejected
              ? "This request was rejected. You can still approve it now. Approval will apply the requested changes to the store."
              : "Check the requested changes, then approve or reject this store update."}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div
            className={cn(
              isRejected ? "flex flex-col gap-2" : "grid grid-cols-2 gap-2",
            )}
          >
            <Button type="button" onClick={handleOpenApprove}>
              <Check data-icon="inline-start" aria-hidden="true" />
              Approve
            </Button>

            {!isRejected ? (
              <Button
                type="button"
                variant="destructive"
                onClick={handleOpenReject}
              >
                <X data-icon="inline-start" aria-hidden="true" />
                Reject
              </Button>
            ) : null}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {isRejected
              ? "Approval is final. The store will use the requested field values."
              : "Approval applies the requested changes to the store. Rejection needs a reason for the seller."}
          </p>
        </CardContent>
      </Card>

      <AlertDialog open={approveOpen} onOpenChange={handleApproveOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isRejected
                ? "Approve this rejected request?"
                : "Approve this store update?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isRejected
                ? "The rejection reason will be removed and the requested changes will be applied to the store. This cannot be undone."
                : "The requested changes will be applied to the seller's store. This cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          {approveError ? (
            <p
              className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              role="alert"
            >
              {approveError}
            </p>
          ) : null}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isApproving}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              type="button"
              disabled={isApproving}
              onClick={(event) => {
                event.preventDefault();
                void handleApprove();
              }}
            >
              {isApproving ? (
                <Spinner data-icon="inline-start" aria-hidden="true" />
              ) : null}
              Approve store update
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={rejectOpen} onOpenChange={handleRejectOpenChange}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Reject this store update?</AlertDialogTitle>
            <AlertDialogDescription>
              Provide a clear reason so the seller can fix the requested
              changes and resubmit them.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex min-w-0 flex-col gap-2">
            <Label htmlFor="store-update-rejection-reason">
              Rejection reason
            </Label>
            <Textarea
              id="store-update-rejection-reason"
              value={reasonDraft}
              onChange={(event) => {
                setReasonDraft(event.target.value);
                if (reasonError) {
                  setReasonError(null);
                }
              }}
              placeholder="Explain what needs to be fixed..."
              rows={4}
              maxLength={STORE_UPDATE_REJECTION_REASON_MAX_LENGTH}
              aria-invalid={reasonError ? true : undefined}
              className="break-words [overflow-wrap:anywhere]"
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Required · This will be shown to the seller</span>
              <span>
                {reasonDraft.length}/{STORE_UPDATE_REJECTION_REASON_MAX_LENGTH}
              </span>
            </div>
            {reasonError ? (
              <p className="text-sm text-destructive" role="alert">
                {reasonError}
              </p>
            ) : null}
            {rejectError ? (
              <p
                className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                role="alert"
              >
                {rejectError}
              </p>
            ) : null}
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isRejecting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              type="button"
              variant="destructive"
              disabled={reasonDraft.trim().length === 0 || isRejecting}
              onClick={(event) => {
                event.preventDefault();
                void handleReject();
              }}
            >
              {isRejecting ? (
                <Spinner data-icon="inline-start" aria-hidden="true" />
              ) : null}
              Reject store update
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
