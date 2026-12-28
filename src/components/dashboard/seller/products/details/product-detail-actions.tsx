"use client";

import Link from "next/link";
import { ExternalLink, Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { SellerProductStatus } from "../types";

type ProductDetailActionsProps = {
  productId: string;
  status: SellerProductStatus;
};

export function ProductDetailActions({
  productId,
  status,
}: ProductDetailActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        nativeButton={false}
        render={
          <Link href={`/dashboard/seller/products/edit/${encodeURIComponent(productId)}`} />
        }
        size="lg"
        className="h-9 cursor-pointer"
      >
        <Pencil data-icon="inline-start" aria-hidden="true" />
        Edit Product
      </Button>

      {status === "approved" ? (
        <Button
          nativeButton={false}
          render={
            <Link
              href={`/explore/${encodeURIComponent(productId)}`}
              target="_blank"
              rel="noreferrer"
            />
          }
          variant="outline"
          size="lg"
          className="h-9 cursor-pointer"
        >
          <ExternalLink data-icon="inline-start" aria-hidden="true" />
          View in Storefront
        </Button>
      ) : null}
    </div>
  );
}
