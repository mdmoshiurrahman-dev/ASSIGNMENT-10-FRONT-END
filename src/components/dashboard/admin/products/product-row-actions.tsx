"use client";

import Link from "next/link";
import { ClipboardCheck, Eye, MoreHorizontalIcon, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";

import type { AdminProduct } from "./types";

type ProductRowActionsProps = {
  product: AdminProduct;
};

export function ProductRowActions({ product }: ProductRowActionsProps) {
  const productHref = `/dashboard/admin/products/${product._id}`;

  function handleDelete() {
    toast.add({
      type: "info",
      title: "Delete action",
      description: `Soft delete for “${product.title}” will be connected once the Admin products API is ready.`,
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Open actions for ${product.title}`}
            className="cursor-pointer text-muted-foreground hover:text-foreground"
          />
        }
      >
        <MoreHorizontalIcon aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        {product.status === "pending" && (
          <DropdownMenuItem render={<Link href={productHref} />}>
            <ClipboardCheck aria-hidden="true" />
            Review
          </DropdownMenuItem>
        )}

        {product.status === 'approved' && (
          <>
            <DropdownMenuItem render={<Link href={productHref} />}>
              <ClipboardCheck aria-hidden="true" />
              Review
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={handleDelete}>
              <Trash2 aria-hidden="true" />
              Delete
            </DropdownMenuItem>
          </>
        )}

        {product.status === "rejected" && (
          <DropdownMenuItem render={<Link href={productHref} />}>
            <Eye aria-hidden="true" />
            View
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
