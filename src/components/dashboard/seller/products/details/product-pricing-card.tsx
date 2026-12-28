import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { formatPrice } from "../product-utils";
import { DetailField } from "./detail-field";
import type { SellerProductDetail } from "./types";

type ProductPricingCardProps = {
  product: SellerProductDetail;
};

export function ProductPricingCard({ product }: ProductPricingCardProps) {
  const sellingPrice = product.discountPrice ?? product.regularPrice;
  const discountPercent =
    product.discountPrice !== null && product.regularPrice > 0
      ? Math.round(
          ((product.regularPrice - product.discountPrice) /
            product.regularPrice) *
            100,
        )
      : null;
  const savings =
    product.discountPrice !== null
      ? product.regularPrice - product.discountPrice
      : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pricing</CardTitle>
        <CardDescription>How this product is priced in the storefront.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 px-3 py-3">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Selling price
            </p>
            <p className="mt-0.5 text-xl font-semibold tracking-tight text-foreground">
              {formatPrice(sellingPrice)}
            </p>
          </div>

          {discountPercent !== null && discountPercent > 0 ? (
            <Badge variant="secondary" className="shrink-0 font-medium">
              {discountPercent}% off
            </Badge>
          ) : null}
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
        </dl>

        {savings !== null && savings > 0 ? (
          <p className="text-xs text-muted-foreground">
            Buyers save {formatPrice(savings)} on this product.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
