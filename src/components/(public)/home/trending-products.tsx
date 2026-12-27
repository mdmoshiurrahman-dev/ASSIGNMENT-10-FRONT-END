import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ProductCard } from "@/components/(public)/explore/product-card";
import type { ExploreProduct } from "@/components/(public)/explore/types";
import { Button } from "@/components/ui/button";

type TrendingProductsResponse = {
  success: boolean;
  data: ExploreProduct[];
};

async function getTrendingProducts(): Promise<ExploreProduct[]> {
  try {
    const res = await fetch(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/products/trending`,
      { cache: "no-store" },
    );
    if (!res.ok) return [];

    const json = (await res.json().catch(()=> [])) as TrendingProductsResponse;
    console.log(json)
    if (!json?.success || !Array.isArray(json.data)) return [];

    return json.data;
  } catch (error) {
    console.error("Failed to fetch trending products:", error);
    return [];
  }
}

export async function TrendingProducts() {
  const products = await getTrendingProducts();

  if (products.length === 0) return null;

  return (
    <section
      aria-labelledby="trending-heading"
      className="relative border-t border-border/60 bg-muted/30 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <Flame className="size-3.5" aria-hidden="true" />
              Most Popular
            </p>
            <h2
              id="trending-heading"
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Trending Products
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              The digital assets creators and buyers are grabbing right now.
            </p>
          </div>

          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/explore" />}
            className="w-fit"
          >
            View all
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
