"use client";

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
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";

import type { SellerProductDetail } from "./types";

type ProductDangerZoneProps = {
  product: SellerProductDetail;
};

export function ProductDangerZone({ product }: ProductDangerZoneProps) {
  const [open, setOpen] = useState(false);
  const hasSales = product.totalSales > 0;

  const deletionExplanation = hasSales
    ? `This product has ${product.totalSales} paid ${
        product.totalSales === 1 ? "order" : "orders"
      }. Deleting it will hide it from the marketplace and your active product list, while existing buyers keep access to their purchases and downloads.`
    : "This product has no paid orders. Deleting it will permanently remove it from your account.";

  function handleConfirmDelete() {
    setOpen(false);
    toast.add({
      type: "info",
      title: "Delete — coming soon",
      description: `Deleting “${product.title}” will be available once the delete API is connected.`,
    });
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
            className="h-9 shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <Trash2 data-icon="inline-start" aria-hidden="true" />
            Delete Product
          </Button>
        </CardContent>
      </Card>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this product?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletionExplanation}
            </AlertDialogDescription>
          </AlertDialogHeader>

          {hasSales ? (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Soft-deleted products are completely hidden from your product
              list and the marketplace. The default deletion label is
              &ldquo;Deleted by seller&rdquo;.
            </p>
          ) : null}

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              type="button"
              variant="destructive"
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
