import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ProductStatusBadge } from "../product-status-badge";
import type { AdminProductDetail } from "../types";
import { ProductApproveAction } from "./product-approve-action";
import { ProductDeleteAction } from "./product-delete-action";
import { ProductRejectAction } from "./product-reject-action";

type ProductModerationPanelProps = {
  product: AdminProductDetail;
  className?: string;
};

export function ProductModerationPanel({
  product,
  className,
}: ProductModerationPanelProps) {
  const { status } = product;

  const description =
    status === "pending"
      ? "Review this product and approve or reject it."
      : status === "rejected"
        ? "This product was rejected. You can still approve it after review."
        : "This product is live. Delete it to remove it from active surfaces.";

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Moderation</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 px-3 py-2.5">
          <span className="text-xs font-medium text-muted-foreground">
            Status
          </span>
          <ProductStatusBadge status={status} />
        </div>

        {status === "pending" ? (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <ProductApproveAction
                productId={product._id}
                productTitle={product.title}
                className="w-full"
              />
              <ProductRejectAction
                productId={product._id}
                productTitle={product.title}
                className="w-full"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Approving publishes the product. Rejecting requires a reason for
              the Seller.
            </p>
          </div>
        ) : status === "rejected" ? (
          <div className="flex flex-col gap-2">
            <ProductApproveAction
              productId={product._id}
              productTitle={product.title}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Approving publishes this product to the marketplace.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <ProductDeleteAction
              productId={product._id}
              productTitle={product.title}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Deleting hides the product from active lists and the marketplace.
              Existing buyers keep their downloads.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
