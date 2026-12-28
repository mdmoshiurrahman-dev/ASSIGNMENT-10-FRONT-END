import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { DetailField } from "./detail-field";
import type { SellerProductDetail } from "./types";

type ProductDetailInfoProps = {
  product: SellerProductDetail;
};

export function ProductDetailInfo({ product }: ProductDetailInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Information</CardTitle>
        <CardDescription>
          Listing content shown to buyers on the storefront.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Category" value={product.category} />
          <DetailField label="Tags">
            {product.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : (
              <span className="text-sm text-muted-foreground">No tags</span>
            )}
          </DetailField>
        </div>

        <Separator />

        <div className="flex flex-col gap-1.5">
          <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Short Description
          </h2>
          <p className="text-sm leading-relaxed font-medium text-foreground">
            {product.shortDescription}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Full Description
          </h2>
          <p className="text-sm leading-relaxed whitespace-pre-line text-foreground">
            {product.fullDescription}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
