import { ImageOff } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { AdminProductDetail } from "../types";
import Image from "next/image";

type ProductDetailMediaProps = {
  product: AdminProductDetail;
};

export function ProductDetailMedia({ product }: ProductDetailMediaProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Previews</CardTitle>
        <CardDescription>
          Thumbnail and gallery images submitted by the Seller.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="relative overflow-hidden rounded-xl border bg-muted">
          <Badge
            variant="secondary"
            className="absolute top-3 left-3 z-10 shadow-sm"
          >
            Thumbnail
          </Badge>
          <div className="aspect-video w-full">
            {product.thumbnail ? (
              <Image
                width={800}
                height={800}
                src={product.thumbnail}
                alt={`${product.title} thumbnail`}
                className="size-full object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center text-muted-foreground">
                <ImageOff className="size-8" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>

        {product.previewImages.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.previewImages.map((url, index) => (
              <div
                key={`${url}-${index}`}
                className="overflow-hidden rounded-lg border bg-muted"
              >
                <div className="aspect-video w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <Image
                    width={800}
                    height={800}
                    src={url}
                    alt={`${product.title} preview ${index + 1}`}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
            No preview images were provided.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
