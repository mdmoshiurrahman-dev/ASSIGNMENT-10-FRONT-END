import { Card, CardContent } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";

import { ProductStatusBadge } from "../product-status-badge";
import type { AdminProductDetail } from "../types";

type ProductDetailHeaderProps = {
  product: AdminProductDetail;
  className?: string;
};

export function ProductDetailHeader({
  product,
  className,
}: ProductDetailHeaderProps) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Product Review
            </p>
            <h1 className="mt-1 text-xl font-bold tracking-tight break-words sm:text-2xl">
              {product.title}
            </h1>
          </div>
          <ProductStatusBadge
            status={product.status}
            className="shrink-0"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>
            Product ID:{" "}
            <span className="font-mono break-all text-foreground/80">
              {product._id}
            </span>
          </span>
          <span>Submitted {formatDateTime(product.createdAt)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
