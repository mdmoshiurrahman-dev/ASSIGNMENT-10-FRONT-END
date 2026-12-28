"use client";

import { useRouter } from "next/navigation";
import { Eye, MoreHorizontalIcon, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";

import type { SellerProduct } from "./types";

type ProductRowActionsProps = {
  product: SellerProduct;
};

export function ProductRowActions({ product }: ProductRowActionsProps) {
  const router = useRouter();

  // Edit and delete are UI-only for now. They will be wired to the
  // product edit/delete endpoints in the next step.
  function handleView() {
    router.push(
      `/dashboard/seller/products/details/${encodeURIComponent(product._id)}`,
    );
  }

  function handlePlaceholderAction(action: string) {
    toast.add({
      type: "info",
      title: `${action} — coming soon`,
      description: `Listing actions for “${product.title}” will be available soon.`,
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
        <DropdownMenuItem onClick={handleView}>
          <Eye aria-hidden="true" />
          View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handlePlaceholderAction("Edit")}>
          <Pencil aria-hidden="true" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => handlePlaceholderAction("Delete")}
        >
          <Trash2 aria-hidden="true" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
