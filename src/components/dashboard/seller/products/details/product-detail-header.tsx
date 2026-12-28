import { Card, CardContent } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";

import { ProductStatusBadge } from "../product-status-badge";
import { ProductDetailActions } from "./product-detail-actions";
import type { SellerProductDetail } from "./types";

type ProductDetailHeaderProps = {
  product: SellerProductDetail;
};

export function ProductDetailHeader({ product }: ProductDetailHeaderProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight break-words sm:text-2xl">
              {product.title}
            </h1>
            <ProductStatusBadge status={product.status} />
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span>
              Product ID:{" "}
              <span className="font-mono break-all text-foreground/80">
                {product._id}
              </span>
            </span>
            <span>Submitted {formatDateTime(product.createdAt)}</span>
            <span>Updated {formatDateTime(product.updatedAt)}</span>
          </div>
        </div>

        <ProductDetailActions
          productId={product._id}
          productTitle={product.title}
          status={product.status}
        />
      </CardContent>
    </Card>
  );
}
