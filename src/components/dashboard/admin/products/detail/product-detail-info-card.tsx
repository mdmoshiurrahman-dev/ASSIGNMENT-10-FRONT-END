import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";
import { getEffectivePrice } from "@/lib/product-price";

import type { AdminProductDetail } from "../types";
import { formatPrice } from "./product-detail-utils";

type ProductDetailInfoCardProps = {
  product: AdminProductDetail;
  className?: string;
};

export function ProductDetailInfoCard({
  product,
  className,
}: ProductDetailInfoCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Pricing &amp; Info</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="rounded-lg border bg-muted/30 px-3 py-2.5">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Effective price
          </p>
          <p className="mt-0.5 text-xl font-semibold tracking-tight text-foreground">
            {formatPrice(getEffectivePrice(product))}
          </p>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField
            label="Regular price"
            value={formatPrice(product.regularPrice)}
          />
          <DetailField
            label="Discount price"
            value={
              product.discountPrice === null
                ? "None"
                : formatPrice(product.discountPrice)
            }
          />
          <div className="sm:col-span-2">
            <DetailField
              label="Submitted"
              value={formatDateTime(product.createdAt)}
            />
          </div>
          <div className="sm:col-span-2">
            <DetailField
              label="Last updated"
              value={formatDateTime(product.updatedAt)}
            />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
