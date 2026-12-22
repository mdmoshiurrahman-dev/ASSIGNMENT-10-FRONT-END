"use client";

import { useRouter } from "next/navigation";
import { Check, TriangleAlert, X } from "lucide-react";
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

import { REJECTION_REASON_MAX_LENGTH } from "./application-utils";
import type { ApplicantAccountStatus } from "./types";

type ReviewApplicationResponse = {
  success?: boolean;
  message?: string;
};

type ApplicationReviewActionsProps = {
  applicationId: string;
  storeName: string;
  applicantStatus: ApplicantAccountStatus | null;
  className?: string;
};

export function ApplicationReviewActions({
  applicationId,
  storeName,
  applicantStatus,
  className,
}: ApplicationReviewActionsProps) {
  const router = useRouter();
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canApprove = applicantStatus === "active";

  function handleApproveOpenChange(open: boolean) {
    if (isSubmitting) {
      return;
    }

    setApproveOpen(open);
    if (!open) {
      setActionError(null);
    }
  }

  function handleRejectOpenChange(open: boolean) {
    if (isSubmitting) {
      return;
    }

    setRejectOpen(open);
    if (!open) {
      setActionError(null);
    }
  }

  function handleOpenApprove() {
    setActionError(null);
    setApproveOpen(true);
  }

  function handleOpenReject() {
    setActionError(null);
    setRejectionReason("");
    setRejectOpen(true);
  }

  async function submitReview(action: "approve" | "reject") {
    if (isSubmitting) {
      return;
    }

    if (action === "reject") {
      const trimmedReason = rejectionReason.trim();

      if (!trimmedReason) {
        setActionError("Rejection reason is required.");
        return;
      }

      if (trimmedReason.length > REJECTION_REASON_MAX_LENGTH) {
        setActionError(
          `Rejection reason must be ${REJECTION_REASON_MAX_LENGTH} characters or less.`,
        );
        return;
      }
    }

    setIsSubmitting(true);
    setActionError(null);

    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        setActionError("Your session has expired. Please sign in again.");
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/seller-applications/${encodeURIComponent(applicationId)}`,
        token,
        "PATCH",
        action === "approve"
          ? { action }
          : { action, rejectionReason: rejectionReason.trim() },
      );

      const data = (await res.json().catch(() => null)) as
        | ReviewApplicationResponse
        | null;

      if (!res.ok || !data?.success) {
        setActionError(
          data?.message ||
            (action === "approve"
              ? "Failed to approve application."
              : "Failed to reject application."),
        );
        return;
      }

      toast.add({
        type: "success",
        description:
          action === "approve"
            ? `${storeName} is now an approved Seller.`
            : `Application from ${storeName} was rejected.`,
      });
      setApproveOpen(false);
      setRejectOpen(false);
      setRejectionReason("");
      router.refresh();
    } catch (error) {
      console.error("Failed to review Seller application:", error);
      setActionError(
        action === "approve"
          ? "Failed to approve application. Please try again."
          : "Failed to reject application. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Card className={className}>
        <CardHeader>
          <CardTitle>Review Actions</CardTitle>
          <CardDescription>
            Approve or reject this Seller application.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {applicantStatus === null ? (
            <p
              className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              role="alert"
            >
              <TriangleAlert
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              Applicant account details are unavailable. This application
              cannot be approved.
            </p>
          ) : applicantStatus === "blocked" ? (
            <p
              className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              role="alert"
            >
              <TriangleAlert
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              This applicant is blocked and cannot be approved as a Seller.
            </p>
          ) : null}

          <div className="flex flex-col gap-2">
            <Button
              type="button"
              onClick={handleOpenApprove}
              disabled={isSubmitting || !canApprove}
              title={
                !canApprove
                  ? "This applicant is not eligible for approval."
                  : undefined
              }
            >
              <Check data-icon="inline-start" aria-hidden="true" />
              Approve application
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleOpenReject}
              disabled={isSubmitting}
            >
              <X data-icon="inline-start" aria-hidden="true" />
              Reject application
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Approving upgrades the applicant from Buyer to Seller. Rejecting
            requires a reason for the applicant.
          </p>
        </CardContent>
      </Card>

      <AlertDialog open={approveOpen} onOpenChange={handleApproveOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Approve {storeName}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will upgrade the applicant from Buyer to Seller and unlock
              their seller dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {actionError ? (
            <p className="text-sm text-destructive" role="alert">
              {actionError}
            </p>
          ) : null}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isSubmitting || !canApprove}
              onClick={() => submitReview("approve")}
            >
              {isSubmitting ? <Spinner /> : "Approve application"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={rejectOpen} onOpenChange={handleRejectOpenChange}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Reject this application?</AlertDialogTitle>
            <AlertDialogDescription>
              Provide a clear reason so the applicant can fix their application
              and resubmit it.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex flex-col gap-2">
            <Label htmlFor="rejectionReason">Rejection reason</Label>
            <Textarea
              id="rejectionReason"
              value={rejectionReason}
              onChange={(event) => {
                setRejectionReason(event.target.value);
                if (actionError) {
                  setActionError(null);
                }
              }}
              placeholder="Explain what needs to be fixed..."
              rows={4}
              maxLength={REJECTION_REASON_MAX_LENGTH}
              disabled={isSubmitting}
              aria-invalid={actionError ? true : undefined}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Required</span>
              <span>
                {rejectionReason.length}/{REJECTION_REASON_MAX_LENGTH}
              </span>
            </div>
            {actionError ? (
              <p className="text-sm text-destructive" role="alert">
                {actionError}
              </p>
            ) : null}
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={isSubmitting || rejectionReason.trim().length === 0}
              onClick={() => submitReview("reject")}
            >
              {isSubmitting ? <Spinner /> : "Reject application"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
