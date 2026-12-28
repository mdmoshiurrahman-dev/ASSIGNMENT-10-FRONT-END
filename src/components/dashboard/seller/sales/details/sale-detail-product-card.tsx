import Image from "next/image";
import Link from "next/link";
import { ExternalLink, FileArchive, HardDrive, Package } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { formatFileSize } from "./sale-detail-utils";
import type { SellerSaleDetail } from "./types";

type SaleDetailProductCardProps = {
  product: SellerSaleDetail["product"];
};

export function SaleDetailProductCard({
  product,
}: SaleDetailProductCardProps) {
  return (
    <section
      aria-labelledby="sale-product-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Package className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="sale-product-heading"
          className="text-base font-semibold tracking-tight sm:text-lg"
        >
          Product
        </h2>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <div className="overflow-hidden rounded-xl bg-muted">
          {product.thumbnail ? (
            <Image
              src={product.thumbnail}
              alt={`${product.title} thumbnail`}
              width={640}
              height={360}
              className="h-36 w-full object-cover"
            />
          ) : (
            <div className="flex h-36 w-full items-center justify-center text-muted-foreground">
              <Package className="size-8" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="h-6 rounded-full px-2.5 text-xs font-medium"
            >
              {product.category}
            </Badge>
            {product.isDeleted ? (
              <Badge
                variant="outline"
                className="h-6 rounded-full px-2.5 text-xs font-medium"
              >
                Removed from store
              </Badge>
            ) : null}
          </div>

          {product.isDeleted ? (
            <h3 className="text-lg leading-snug font-semibold">
              {product.title}
            </h3>
          ) : (
            <Link
              href={`/explore/${product.id}`}
              className="inline-flex items-start gap-1.5 text-lg leading-snug font-semibold hover:text-primary"
            >
              {product.title}
              <ExternalLink
                className="mt-1.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5">
              <FileArchive className="size-3.5" aria-hidden="true" />
              <span className="font-mono font-medium text-foreground">
                {product.fileType}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5">
              <HardDrive className="size-3.5" aria-hidden="true" />
              <span className="font-mono font-medium text-foreground">
                {formatFileSize(product.fileSize)}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
