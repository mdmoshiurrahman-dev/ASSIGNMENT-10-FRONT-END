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
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { simulateProductAction } from "./product-action-mock";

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

  async function handleDelete() {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setActionError(null);

    try {
      const result = await simulateProductAction(productId, "delete");

      if (!result.success) {
        setActionError("Failed to delete product.");
        return;
      }

      toast.add({
        type: "success",
        title: "Product deleted",
        description: `"${productTitle}" was hidden from the marketplace and active lists.`,
      });
      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to delete product:", error);
      setActionError("Failed to delete product. Please try again.");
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
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this product?</AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{productTitle}&rdquo; will be hidden from the marketplace
              and active lists. Existing buyers keep access to their purchases
              and downloads.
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
              variant="destructive"
              disabled={isSubmitting}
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
