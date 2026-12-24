import { FileText } from "lucide-react";

import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import { formatFileSize } from "@/components/dashboard/seller/const_data/product-limits";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { AdminProductDetail } from "../types";

type ProductDetailFileCardProps = {
  product: AdminProductDetail;
};

export function ProductDetailFileCard({ product }: ProductDetailFileCardProps) {
  const file = product.digitalFileUrl;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Digital File</CardTitle>
        <CardDescription>
          Private downloadable file attached to this product.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p
              className="truncate text-sm font-medium text-foreground"
              title={file.originalFilename}
            >
              {file.originalFilename}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {formatFileSize(file.size)} · {file.resourceType}
            </p>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField
            label="Original filename"
            value={file.originalFilename}
          />
          <DetailField label="File size" value={formatFileSize(file.size)} />
          <DetailField label="Resource type" value={file.resourceType} />
          <DetailField label="Public ID" value={file.publicId} mono />
        </dl>
      </CardContent>
    </Card>
  );
}
