import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { AdminProductDetail } from "../types";

type ProductDetailDescriptionProps = {
  product: AdminProductDetail;
};

export function ProductDetailDescription({
  product,
}: ProductDetailDescriptionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Details</CardTitle>
        <CardDescription>
          Listing information submitted for Admin review.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Category" value={product.category} />
          <DetailField label="Tags">
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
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
