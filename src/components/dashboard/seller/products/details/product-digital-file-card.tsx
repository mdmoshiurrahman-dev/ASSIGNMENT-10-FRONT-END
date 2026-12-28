import { FileText, LockKeyhole } from "lucide-react";

import { formatFileSize } from "@/components/dashboard/seller/const_data/product-limits";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { DetailField } from "./detail-field";
import type { SellerProductDigitalFile } from "./types";

type ProductDigitalFileCardProps = {
  file: SellerProductDigitalFile;
};

function getFileExtension(filename: string): string {
  const lastDotIndex = filename.lastIndexOf(".");

  if (lastDotIndex <= 0 || lastDotIndex === filename.length - 1) {
    return "Unknown";
  }

  return filename.slice(lastDotIndex + 1).toUpperCase();
}

export function ProductDigitalFileCard({
  file,
}: ProductDigitalFileCardProps) {
  const fileType = getFileExtension(file.originalFilename);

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
          <DetailField label="File type" value={fileType} />
          <DetailField label="File size" value={formatFileSize(file.size)} />
          <DetailField label="Resource type" value={file.resourceType} />
        </dl>

        <div className="flex items-start gap-2 rounded-lg border border-dashed px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
          <LockKeyhole
            className="mt-0.5 size-3.5 shrink-0"
            aria-hidden="true"
          />
          <p>
            This file is stored privately. Buyers get protected access after
            purchase, and its direct URL is never exposed here.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
