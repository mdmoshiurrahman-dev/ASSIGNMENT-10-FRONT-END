import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";

import type { AdminProductDetail } from "../types";

type ProductDetailSellerCardProps = {
  product: AdminProductDetail;
  className?: string;
};

export function ProductDetailSellerCard({
  product,
  className,
}: ProductDetailSellerCardProps) {
  const { seller } = product;
  const sellerName = seller.name.trim()
  const sellerEmail = seller.email.trim()

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Seller</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Avatar className="size-11">
            {seller.image ? (
              <AvatarImage src={seller.image} alt={sellerName} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
              {(sellerName)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {sellerName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {sellerEmail}
            </p>
          </div>
        </div>

        <DetailField label="Seller ID" value={seller._id} mono />
      </CardContent>
    </Card>
  );
}
