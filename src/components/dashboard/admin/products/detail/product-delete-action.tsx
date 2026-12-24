"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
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

import { PRODUCT_DELETION_LABEL_MAX_LENGTH } from "./product-detail-utils";
import { deleteProduct } from "./product-status-api";

type ProductDeleteActionProps = {
  productId: string;
  productTitle: string;
  className?: string;
};

export function ProductDeleteAction({
  productId,
  productTitle,
  className,
}: ProductDeleteActionProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deletionLabel, setDeletionLabel] = useState("");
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
    setDeletionLabel("");
    setOpen(true);
  }

  async function handleDelete() {
    if (isSubmitting) {
      return;
    }

    const trimmedLabel = deletionLabel.trim();

    if (!trimmedLabel) {
      setActionError("Deletion label is required.");
      return;
    }

    if (trimmedLabel.length > PRODUCT_DELETION_LABEL_MAX_LENGTH) {
      setActionError(
        `Deletion label must be ${PRODUCT_DELETION_LABEL_MAX_LENGTH} characters or less.`,
      );
      return;
    }

    setIsSubmitting(true);
    setActionError(null);

    try {
      const result = await deleteProduct(productId, trimmedLabel);

      if (!result.success) {
        setActionError(result.message);
        toast.add({
          type: "error",
          title: "Product not deleted",
          description: result.message,
        });
        return;
      }

      toast.add({
        type: "success",
        title: "Product deleted",
        description: `"${productTitle}" was hidden from the marketplace and active lists.`,
      });
      setOpen(false);
      setDeletionLabel("");
      router.refresh();
    } catch (error) {
      console.error("Failed to delete product:", error);
      const message = "Failed to delete product. Please try again.";
      setActionError(message);
      toast.add({
        type: "error",
        title: "Product not deleted",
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
        <Trash2 data-icon="inline-start" aria-hidden="true" />
        Delete
      </Button>

      <AlertDialog open={open} onOpenChange={handleOpenChange}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this product?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{productTitle}&rdquo; will be hidden from the marketplace
              and active lists. Existing buyers keep access to their purchases
              and downloads.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex flex-col gap-2">
            <Label htmlFor="product-deletion-label">Deletion label</Label>
            <Textarea
              id="product-deletion-label"
              value={deletionLabel}
              onChange={(event) => {
                setDeletionLabel(event.target.value);
                if (actionError) {
                  setActionError(null);
                }
              }}
              placeholder="Explain why this product is deleted..."
              rows={3}
              maxLength={PRODUCT_DELETION_LABEL_MAX_LENGTH}
              disabled={isSubmitting}
              aria-invalid={actionError ? true : undefined}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Required</span>
              <span>
                {deletionLabel.length}/{PRODUCT_DELETION_LABEL_MAX_LENGTH}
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
              disabled={isSubmitting || deletionLabel.trim().length === 0}
              onClick={handleDelete}
            >
              {isSubmitting ? <Spinner /> : "Delete product"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
