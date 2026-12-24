"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { useState } from "react";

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
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

import { updateProductStatus } from "./product-status-api";
import { PRODUCT_REJECTION_REASON_MAX_LENGTH } from "./product-detail-utils";

type ProductRejectActionProps = {
  productId: string;
  productTitle: string;
  className?: string;
};

export function ProductRejectAction({
  productId,
  productTitle,
  className,
}: ProductRejectActionProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (isSubmitting) {
      return;
    }

    setOpen(nextOpen);
    if (!nextOpen) {
      setActionError(null);
    }
  }

  function handleOpen() {
    setActionError(null);
    setRejectionReason("");
    setOpen(true);
  }

  async function handleReject() {
    if (isSubmitting) {
      return;
    }

    const trimmedReason = rejectionReason.trim();

    if (!trimmedReason) {
      setActionError("Rejection reason is required.");
      return;
    }

    if (trimmedReason.length > PRODUCT_REJECTION_REASON_MAX_LENGTH) {
      setActionError(
        `Rejection reason must be ${PRODUCT_REJECTION_REASON_MAX_LENGTH} characters or less.`,
      );
      return;
    }

    setIsSubmitting(true);
    setActionError(null);

    try {
      const result = await updateProductStatus(
        productId,
        "rejected",
        trimmedReason,
      );

      if (!result.success) {
        setActionError(result.message);
        toast.add({
          type: "error",
          title: "Product not rejected",
          description: result.message,
        });
        return;
      }

      toast.add({
        type: "success",
        title: "Product rejected",
        description: `"${productTitle}" was rejected with a reason for the Seller.`,
      });
      setOpen(false);
      setRejectionReason("");
      router.refresh();
    } catch (error) {
      console.error("Failed to reject product:", error);
      const message = "Failed to reject product. Please try again.";
      setActionError(message);
      toast.add({
        type: "error",
        title: "Product not rejected",
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        onClick={handleOpen}
        disabled={isSubmitting}
        className={className}
      >
        <X data-icon="inline-start" aria-hidden="true" />
        Reject
      </Button>

      <AlertDialog open={open} onOpenChange={handleOpenChange}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Reject this product?</AlertDialogTitle>
            <AlertDialogDescription>
              Provide a clear reason so the Seller can fix the product and
              resubmit it for review.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex flex-col gap-2">
            <Label htmlFor="product-rejection-reason">Rejection reason</Label>
            <Textarea
              id="product-rejection-reason"
              value={rejectionReason}
              onChange={(event) => {
                setRejectionReason(event.target.value);
                if (actionError) {
                  setActionError(null);
                }
              }}
              placeholder="Explain what needs to be fixed..."
              rows={4}
              maxLength={PRODUCT_REJECTION_REASON_MAX_LENGTH}
              disabled={isSubmitting}
              aria-invalid={actionError ? true : undefined}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Required · This will be shown to the Seller</span>
              <span>
                {rejectionReason.length}/{PRODUCT_REJECTION_REASON_MAX_LENGTH}
              </span>
            </div>
            {actionError ? (
              <p className="text-sm text-destructive" role="alert">
                {actionError}
              </p>
            ) : null}
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              type="button"
              variant="destructive"
              disabled={
                isSubmitting || rejectionReason.trim().length === 0
              }
              onClick={handleReject}
            >
              {isSubmitting ? <Spinner /> : "Reject product"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
