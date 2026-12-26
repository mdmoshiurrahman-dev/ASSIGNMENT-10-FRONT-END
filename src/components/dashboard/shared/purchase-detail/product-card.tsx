import Image from "next/image";
import Link from "next/link";
import { ExternalLink, FileArchive, HardDrive, Mail } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { formatFileSize } from "./purchase-detail-utils";
import type { PurchaseDetailData } from "./types";

type ProductCardProps = {
  product: PurchaseDetailData["product"];
  seller: PurchaseDetailData["seller"];
};

export function ProductCard({ product, seller }: ProductCardProps) {
  return (
    <section
      aria-label="Purchased product"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
        <div className="relative size-28 shrink-0 overflow-hidden rounded-xl bg-muted">
          {product.thumbnail ? (
            <Image
              src={product.thumbnail}
              alt={`${product.title} thumbnail`}
              width={224}
              height={224}
              className="size-full object-cover"
            />
          ) : null}
        </div>

        <div className="min-w-0 flex-1 space-y-3">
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
            <h2 className="text-lg leading-snug font-semibold sm:text-xl">
              {product.title}
            </h2>
          ) : (
            <Link
              href={`/explore/${product.id}`}
              className="inline-flex items-start gap-1.5 text-lg leading-snug font-semibold hover:text-primary sm:text-xl"
            >
              {product.title}
              <ExternalLink
                className="mt-1.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <p className="flex items-center gap-1.5">
              <span className="text-muted-foreground">Sold by</span>
              <span className="font-medium">{seller.name}</span>
            </p>
            <a
              href={`mailto:${seller.email}`}
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              aria-label={`Email seller at ${seller.email}`}
            >
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              {seller.email}
            </a>
          </div>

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

          {product.isDeleted ? (
            <p className="text-xs leading-5 text-muted-foreground">
              This product is no longer listed in the store. Your order details
              stay available here.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
