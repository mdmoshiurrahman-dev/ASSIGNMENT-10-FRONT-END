import Image from "next/image";

import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { ProductRowActions } from "./product-row-actions";
import { ProductStatusBadge } from "./product-status-badge";
import { formatPrice, formatShortDate } from "./product-utils";
import type { SellerProduct } from "./types";

type ProductTableRowProps = {
  product: SellerProduct;
};

export function ProductTableRow({ product }: ProductTableRowProps) {
  const effectivePrice = product.discountPrice ?? product.regularPrice;

  return (
    <TableRow>
      <TableCell className="px-4 py-3 whitespace-normal">
        <div className="flex max-w-[340px] min-w-0 items-start gap-3">
          <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src={product.thumbnail}
              alt={`${product.title} thumbnail`}
              width={128}
              height={96}
              sizes="64px"
              className="size-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <p
              className="truncate text-sm font-medium text-foreground"
              title={product.title}
            >
              {product.title}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {product.category}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-semibold tabular-nums">
            {formatPrice(effectivePrice)}
          </span>
          {product.discountPrice !== null ? (
            <span className="text-xs text-muted-foreground line-through tabular-nums">
              {formatPrice(product.regularPrice)}
            </span>
          ) : null}
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <ProductStatusBadge status={product.status} />
      </TableCell>

      <TableCell className="px-4 py-3">
        <span
          className={cn(
            "text-sm tabular-nums",
            product.totalSales === 0
              ? "text-muted-foreground"
              : "font-medium text-foreground",
          )}
        >
          {product.totalSales.toLocaleString("en-US")}
        </span>
      </TableCell>

      <TableCell className="px-4 py-3">
        <span className="text-sm text-muted-foreground">
          {formatShortDate(product.updatedAt)}
        </span>
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <div className="flex justify-end">
          <ProductRowActions product={product} />
        </div>
      </TableCell>
    </TableRow>
  );
}
