import { ProductsEmptyState } from "./products-empty-state";
import { ProductsPagination } from "./products-pagination";
import { ProductsTable } from "./products-table";
import type {
  AdminProductsFetchResult,
  ProductFilterStatus,
} from "./types";

type ProductsTableSectionProps = {
  getProducts: () => Promise<AdminProductsFetchResult>;
  status: ProductFilterStatus;
  hasActiveFilters: boolean;
};

type EmptyStateContent = {
  title: string;
  description: string;
  showClearFilters: boolean;
};

function getEmptyStateContent(
  status: ProductFilterStatus,
  hasActiveFilters: boolean,
): EmptyStateContent {
  if (hasActiveFilters) {
    return {
      title: "No products match your filters",
      description:
        "Try a different search term or category to find the product you're looking for.",
      showClearFilters: true,
    };
  }

  switch (status) {
    case "pending":
      return {
        title: "You're all caught up",
        description:
          "There are no products waiting for review right now. New Seller submissions will appear here.",
        showClearFilters: false,
      };
    case "approved":
      return {
        title: "No approved products yet",
        description:
          "Once you approve a pending product, it will appear here and go live on the storefront.",
        showClearFilters: false,
      };
    case "rejected":
      return {
        title: "No rejected products",
        description:
          "Products you reject will be listed here so you can revisit moderation decisions.",
        showClearFilters: false,
      };
    case "all":
      return {
        title: "No products yet",
        description:
          "Seller submissions will appear here as soon as they are created.",
        showClearFilters: false,
      };
  }
}

export async function ProductsTableSection({
  getProducts,
  status,
  hasActiveFilters,
}: ProductsTableSectionProps) {
  const result = await getProducts();

  if (result.status === "error") {
    return (
      <ProductsEmptyState
        title="No products to show"
        description="We couldn't load products right now. Please check back in a moment."
      />
    );
  }

  if (result.products.length === 0) {
    const emptyState = getEmptyStateContent(status, hasActiveFilters);

    return <ProductsEmptyState {...emptyState} />;
  }

  return (
    <>
      <ProductsTable products={result.products} />
      <ProductsPagination
        currentPage={result.meta.currentPage}
        totalPages={result.meta.totalPages}
        totalCount={result.meta.totalCount}
        pageSize={result.meta.pageSize}
      />
    </>
  );
}
