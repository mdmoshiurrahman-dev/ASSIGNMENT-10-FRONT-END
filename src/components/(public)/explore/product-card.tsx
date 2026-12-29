import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getEffectivePrice } from "@/lib/product-price";

import type { ExploreProduct } from "./types";

type ProductCardProps = {
  product: ExploreProduct;
};

function formatPrice(amount: number) {
  return `৳${amount.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
}

export function ProductCard({ product }: ProductCardProps) {
  const effectivePrice = getEffectivePrice(product);
  const discountPercent =
    product.discountPrice !== null && product.regularPrice > 0
      ? Math.round((product.discountPrice / product.regularPrice) * 100)
      : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Image
          src={product.thumbnail}
          alt={`${product.title} thumbnail`}
          width={640}
          height={400}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-2">
          <h2 className="line-clamp-2 text-base leading-snug font-semibold transition-colors group-hover:text-primary">
            {product.title}
          </h2>

          {product.reviewCount > 0 ? (
            <div
              className="flex items-center gap-1.5 text-sm"
              aria-label={`Rated ${product.averageRating.toFixed(1)} out of 5 from ${product.reviewCount} reviews`}
            >
              <Star
                className="size-4 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              <span className="font-medium">
                {product.averageRating.toFixed(1)}
              </span>
              <span className="text-muted-foreground">
                ({product.reviewCount})
              </span>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No ratings yet</p>
          )}

          <p className="text-sm text-muted-foreground">
            by {product.sellerName}
          </p>
        </div>

        <div className="mt-auto space-y-3">
          <div className="flex justify-between">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-lg font-bold">
                {formatPrice(effectivePrice)}
              </span>
              {product.discountPrice !== null && (
                <>
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.regularPrice)}
                  </span>
                </>
              )}
            </div>
            <span className="rounded-full bg-emerald-500/90 px-2.5 pb-1 pt-1.5 text-xs font-semibold text-white shadow-sm">
              {discountPercent}% OFF
            </span>
          </div>

          <Button
            variant="outline"
            className="w-full"
            nativeButton={false}
            render={<Link href={`/explore/${product.id}`} />}
          >
            View Details
            <ArrowRight
              className="transition-transform group-hover/button:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </article>
  );
}
