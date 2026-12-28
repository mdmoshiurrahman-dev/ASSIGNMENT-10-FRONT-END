"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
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
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

import type { DeleteSellerProductResponse, SellerProductDetail } from "./types";

type ProductDangerZoneProps = {
  product: SellerProductDetail;
};

export function ProductDangerZone({ product }: ProductDangerZoneProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirmTitle, setConfirmTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const hasSales = product.totalSales > 0;
  const isTitleMatch =
    confirmTitle.trim() === product.title.trim().toUpperCase();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setConfirmTitle("");
    }
  }

  const deletionExplanation = hasSales
    ? `This product has ${product.totalSales} paid ${
        product.totalSales === 1 ? "order" : "orders"
      }. Deleting it will hide it from the marketplace and your product list. Existing buyers keep their purchases and downloads.`
    : "This product has no paid or pending orders. Deleting it will permanently remove it from your account.";

  async function handleConfirmDelete() {
    if (!isTitleMatch || isDeleting) {
      return;
    }
    setIsDeleting(true);

    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        toast.add({
          type: "error",
          title: "Delete failed",
          description: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products/delete`,
        token,
        "DELETE",
        { productId: product._id },
      );

      const data = (await res.json().catch(() => null)) as
        | DeleteSellerProductResponse
        | null;

      if (!res.ok || !data?.success) {
        toast.add({
          type: "error",
          title: "Delete failed",
          description: data?.message || "Failed to delete product.",
        });
        return;
      }

      toast.add({
        type: "success",
        title: "Product deleted",
        description: data.message || "Product deleted successfully.",
      });
      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (error) {
      console.error("Failed to delete product:", error);
      toast.add({
        type: "error",
        title: "Delete failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsDeleting(false);
      handleOpenChange(false);
    }
  }

  return (
    <>
      <Card className="ring-destructive/20">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-base font-semibold text-destructive">
              Danger Zone
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {deletionExplanation}
            </p>
          </div>

          <Button
            type="button"
            variant="destructive"
            onClick={() => setOpen(true)}
            disabled={isDeleting}
            className="h-9 shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <Trash2 data-icon="inline-start" aria-hidden="true" />
            {isDeleting ? "Deleting..." : "Delete Product"}
          </Button>
        </CardContent>
      </Card>

      <AlertDialog open={open} onOpenChange={handleOpenChange}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this product?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletionExplanation}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex flex-col gap-2">
            <label htmlFor="delete-confirm-title" className="text-sm">
              Type{" "}
              <span className="font-semibold">
                {product.title.trim().toUpperCase()}
              </span>{" "}
              to confirm
            </label>
            <Input
              id="delete-confirm-title"
              value={confirmTitle}
              onChange={(event) => setConfirmTitle(event.target.value)}
              placeholder={product.title.trim().toUpperCase()}
              autoComplete="off"
              className="h-10"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              type="button"
              variant="destructive"
              disabled={!isTitleMatch || isDeleting}
              onClick={handleConfirmDelete}
            >
              Delete product
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
