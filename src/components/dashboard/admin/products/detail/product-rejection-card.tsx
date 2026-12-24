import { TriangleAlert } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { AdminProductDetail } from "../types";

type ProductRejectionCardProps = {
  product: AdminProductDetail;
};

export function ProductRejectionCard({ product }: ProductRejectionCardProps) {
  return (
    <Card className="bg-destructive/5 ring-destructive/20">
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-destructive">
          <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
          <h2 className="text-sm font-semibold">Rejection reason</h2>
        </div>
        <p className="text-sm leading-relaxed whitespace-pre-line text-foreground">
          {product.rejectionReason?.trim() || "No rejection reason provided."}
        </p>
      </CardContent>
    </Card>
  );
}
