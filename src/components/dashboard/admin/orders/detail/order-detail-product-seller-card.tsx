import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileArchive, Mail, Package } from "lucide-react";

import { formatFileSize } from "@/components/dashboard/seller/const_data/product-limits";
import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import { getInitials } from "../order-utils";
import { OrderDetailCardHeader } from "./order-detail-card-header";
import type { AdminOrderDetail } from "./types";

type OrderDetailProductSellerCardProps = {
  order: AdminOrderDetail;
  className?: string;
};

export function OrderDetailProductSellerCard({
  order,
  className,
}: OrderDetailProductSellerCardProps) {
  const { product, seller } = order;

  return (
    <Card className={cn(className)}>
      <OrderDetailCardHeader
        icon={Package}
        title="Product & Seller"
        description="Purchased item and the seller fulfilling this order."
      />

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary/15 via-primary/10 to-accent ring-1 ring-primary/10 sm:size-24">
            {product.thumbnail ? (
              <Image
                src={product.thumbnail}
                alt={`${product.title} thumbnail`}
                fill
                sizes="96px"
                className="object-cover"
              />
            ) : (
              <>
                <span
                  className="absolute -right-4 -bottom-5 size-16 rounded-full bg-primary/10 blur-xl"
                  aria-hidden="true"
                />
                <Package
                  className="relative size-8 text-primary/70"
                  aria-hidden="true"
                />
              </>
            )}
          </div>

          <div className="min-w-0 flex-1">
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
                  className="h-6 rounded-full border-destructive/20 bg-destructive/10 px-2.5 text-xs font-medium text-destructive"
                >
                  Removed from store
                </Badge>
              ) : null}

              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <FileArchive className="size-3.5" aria-hidden="true" />
                <span>{product.fileType}</span>
                <span aria-hidden="true">·</span>
                <span>{formatFileSize(product.fileSize)}</span>
              </span>
            </div>

            {product.isDeleted ? (
              <p className="mt-2 text-base leading-snug font-semibold tracking-tight text-foreground">
                {product.title}
              </p>
            ) : (
              <Link
                href={`/dashboard/admin/products/${product.id}`}
                className="group/product mt-2 inline-flex items-start gap-1.5 text-base leading-snug font-semibold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
              >
                {product.title}
                <ArrowUpRight
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover/product:text-primary"
                  aria-hidden="true"
                />
              </Link>
            )}

            <p className="mt-2 text-xs text-muted-foreground">
              Product ID{" "}
              <span className="font-mono break-all text-foreground/80">
                {product.id}
              </span>
            </p>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Seller
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar className="size-10 shrink-0">
                {seller.image ? (
                  <AvatarImage src={seller.image} alt={seller.storeName} />
                ) : null}
                <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                  {getInitials(seller.storeName)}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {seller.storeName}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                  <span>{seller.name}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`mailto:${seller.email}`}
                    className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-foreground"
                    aria-label={`Email seller at ${seller.email}`}
                  >
                    <Mail className="size-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{seller.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex  flex-col gap-3">
              <Button
                nativeButton={false}
                render={<Link href={`/dashboard/admin/users/${seller.id}`} />}
                variant="outline"
                size="sm"
                className="w-full shrink-0 cursor-pointer rounded-full px-3"
              >
                Profile
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
              <Button
                nativeButton={false}
                render={
                  <Link href={`/sellers/${encodeURIComponent(seller.id)}`} />
                }
                variant="outline"
                size="sm"
                className="w-full shrink-0 cursor-pointer rounded-full px-3"
              >
                Public profile
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <dl>
            <DetailField label="Seller ID" value={seller.id} mono />
          </dl>
        </div>
      </CardContent>
    </Card>
  );
}
