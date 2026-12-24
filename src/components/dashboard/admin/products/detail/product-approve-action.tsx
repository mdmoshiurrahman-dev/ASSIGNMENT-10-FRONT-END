"use client";

import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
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
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { updateProductStatus } from "./product-status-api";

type ProductApproveActionProps = {
  productId: string;
  productTitle: string;
  className?: string;
};

export function ProductApproveAction({
  productId,
  productTitle,
  className,
}: ProductApproveActionProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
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
    setOpen(true);
  }

  async function handleApprove() {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setActionError(null);

    try {
      const result = await updateProductStatus(productId, "approved");

      if (!result.success) {
        setActionError(result.message);
        toast.add({
          type: "error",
          title: "Product not approved",
          description: result.message,
        });
        return;
      }

      toast.add({
        type: "success",
        title: "Product approved",
        description: `"${productTitle}" is now live on the marketplace.`,
      });
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to approve product:", error);
      const message = "Failed to approve product. Please try again.";
      setActionError(message);
      toast.add({
        type: "error",
        title: "Product not approved",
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
        onClick={handleOpen}
        disabled={isSubmitting}
        className={className}
      >
        <Check data-icon="inline-start" aria-hidden="true" />
        Approve
      </Button>

      <AlertDialog open={open} onOpenChange={handleOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Approve this product?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{productTitle}&rdquo; will be published to the marketplace
              and become visible to buyers.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {actionError ? (
            <p className="text-sm text-destructive" role="alert">
              {actionError}
            </p>
          ) : null}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              type="button"
              disabled={isSubmitting}
              onClick={handleApprove}
            >
              {isSubmitting ? <Spinner /> : "Approve product"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
