"use client";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ProductCard } from "./product-card";
import type { ExploreProduct } from "./types";

type ProductGridProps = {
  products: ExploreProduct[];
  onClearFilters: () => void;
};

export function ProductGrid({ products, onClearFilters }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center">
        <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Search className="size-5" aria-hidden="true" />
        </span>
        <h2 className="text-lg font-semibold">No products found</h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Try adjusting your search or filters to find more digital assets.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          className="mt-5"
        >
          Clear filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
