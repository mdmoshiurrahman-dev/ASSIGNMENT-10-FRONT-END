import Link from "next/link";
import { Search } from "lucide-react";

import { ExplorePagination } from "@/components/(public)/explore/explore-pagination";
import { ExploreSearch } from "@/components/(public)/explore/explore-search";
import { ProductGrid } from "@/components/(public)/explore/product-grid";
import type {
  ExploreProduct,
  ExploreProductsMeta,
} from "@/components/(public)/explore/types";
import { Button } from "@/components/ui/button";

type SellerProductsSectionProps = {
  sellerId: string;
  storeName: string;
  products: ExploreProduct[];
  meta: ExploreProductsMeta;
  search: string;
  errorMessage?: string | null;
};

export function SellerProductsSection({
  sellerId,
  storeName,
  products,
  meta,
  search,
  errorMessage,
}: SellerProductsSectionProps) {
  const { totalCount, currentPage, totalPages, pageSize } = meta;

  const firstItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <section
      id="seller-products"
      aria-labelledby="seller-products-heading"
      className="space-y-6 border-t border-border pt-10"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2
            id="seller-products-heading"
            className="text-2xl font-bold tracking-tight"
          >
            Products by {storeName}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {errorMessage
              ? "Failed to load products"
              : totalCount === 0
                ? "No products found"
                : `Showing ${firstItem}–${lastItem} of ${totalCount} products`}
          </p>
        </div>

        <div className="w-full md:max-w-sm">
          <ExploreSearch value={search} />
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center text-sm text-muted-foreground">
          {errorMessage}
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center">
          <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Search className="size-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-semibold">No products found</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {search.trim()
              ? `No products in this store matched "${search.trim()}".`
              : "This creator hasn't published any approved products yet."}
          </p>
          {search.trim() && (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={`/sellers/${sellerId}`} />}
              className="mt-5"
            >
              Clear search
            </Button>
          )}
        </div>
      ) : (
        <>
          <ProductGrid products={products} />
          <ExplorePagination page={currentPage} totalPages={totalPages} />
        </>
      )}
    </section>
  );
}
