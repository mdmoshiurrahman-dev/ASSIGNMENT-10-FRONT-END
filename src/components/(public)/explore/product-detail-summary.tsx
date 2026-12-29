import Link from "next/link";
import { CalendarDays, FileArchive, HardDrive, Tag, User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { ProductDetailPurchaseActions } from "./product-detail-purchase-actions";
import { ProductDetailRating } from "./product-detail-rating";
import type {
  ProductDetail,
  ProductDetailReview,
  ProductPaymentStatus,
} from "./product-detail-types";
import {
  formatFileSize,
  formatLongDate,
  formatPrice,
  getEffectivePrice,
} from "./product-detail-utils";

type ProductDetailSummaryProps = {
  product: ProductDetail;
  reviews: ProductDetailReview[];
  discountPercent: number | null;
  whiteList: { status: boolean };
  paymentStatus: ProductPaymentStatus;
};

export function ProductDetailSummary({
  whiteList,
  paymentStatus,
  product,
  reviews,
  discountPercent,
}: ProductDetailSummaryProps) {
  const effectivePrice = getEffectivePrice(product);

  return (
    <aside
      aria-label="Product summary"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="flex flex-col gap-6 p-5 sm:p-6">
        <div className="space-y-4">
          <Badge
            variant="secondary"
            className="h-6 rounded-full px-2.5 text-xs font-medium"
          >
            {product.category}
          </Badge>

          <div>
            <h1 className="text-2xl leading-tight font-bold tracking-tight text-foreground sm:text-3xl">
              {product.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              <ProductDetailRating reviews={reviews} />
              <span className="text-border" aria-hidden="true">
                •
              </span>
              <span className="text-muted-foreground">
                by{" "}
                <span className="font-medium text-foreground">
                  {product.sellerName}
                </span>
              </span>
                <Button
                  variant="outline"
                  size="xs"
                  nativeButton={false}
                  render={
                    <Link
                      href={`/sellers/${encodeURIComponent(product.sellerId as string)}`}
                    />
                  }
                  className="ml-1 rounded-full"
                >
                  <User className="size-3" aria-hidden="true" />
                  View Profile
                </Button>
            </div>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {product.shortDescription}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-primary/15 bg-primary/5 p-4 dark:bg-primary/10">
          <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            Price
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-3xl font-bold tracking-tight text-foreground">
              {formatPrice(effectivePrice)}
            </span>
            {product.discountPrice !== null ? (
              <span className="text-base text-muted-foreground line-through">
                {formatPrice(product.regularPrice)}
              </span>
            ) : null}
            {discountPercent !== null && discountPercent > 0 ? (
              <Badge className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-emerald-500">
                {discountPercent}% OFF
              </Badge>
            ) : null}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            One-time payment · Instant digital access
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-muted/30 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              <FileArchive className="size-3.5" aria-hidden="true" />
              File type
            </p>
            <p className="mt-1.5 font-mono text-sm font-semibold text-foreground">
              {product.fileType}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              <HardDrive className="size-3.5" aria-hidden="true" />
              File size
            </p>
            <p className="mt-1.5 font-mono text-sm font-semibold text-foreground">
              {formatFileSize(product.fileSize)}
            </p>
          </div>
        </div>

        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
          Last updated {formatLongDate(product.updatedAt)}
        </p>

        <Separator />

        <ProductDetailPurchaseActions
          whiteList={whiteList}
          paymentStatus={paymentStatus}
          id={product.id}
        />

        {product.tags.length > 0 ? (
          <div className="space-y-2.5">
            <p className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              <Tag className="size-3.5" aria-hidden="true" />
              Tags
            </p>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
