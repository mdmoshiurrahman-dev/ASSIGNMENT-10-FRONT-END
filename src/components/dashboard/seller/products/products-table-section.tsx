import { ProductsEmptyState } from "./products-empty-state";
import { ProductsPagination } from "./products-pagination";
import { ProductsTable } from "./products-table";
import type { SellerProductsFetchResult } from "./types";

type ProductsTableSectionProps = {
  getProducts: () => Promise<SellerProductsFetchResult>;
  hasActiveFilters: boolean;
};

type EmptyStateContent = {
  title: string;
  description: string;
  showClearFilters: boolean;
  showAddProduct: boolean;
};

function getEmptyStateContent(hasActiveFilters: boolean): EmptyStateContent {
  if (hasActiveFilters) {
    return {
      title: "No products match your filters",
      description:
        "Try adjusting your search, status, or category filter to find the product you're looking for.",
      showClearFilters: true,
      showAddProduct: false,
    };
  }

  return {
    title: "No products yet",
    description: "Add your first digital product to start selling on PixelMart.",
    showClearFilters: false,
    showAddProduct: true,
  };
}

export async function ProductsTableSection({
  getProducts,
  hasActiveFilters,
}: ProductsTableSectionProps) {
  const result = await getProducts();

  if (result.status === "error") {
    return (
      <ProductsEmptyState
        title="Unable to load products"
        description={result.message}
      />
    );
  }

  if (result.products.length === 0) {
    return <ProductsEmptyState {...getEmptyStateContent(hasActiveFilters)} />;
  }

  return (
    <div className="flex flex-col gap-4">
      <ProductsTable products={result.products} />

      <ProductsPagination
        currentPage={result.meta.currentPage}
        totalPages={result.meta.totalPages}
        totalCount={result.meta.totalCount}
        pageSize={result.meta.pageSize}
      />
    </div>
  );
}
