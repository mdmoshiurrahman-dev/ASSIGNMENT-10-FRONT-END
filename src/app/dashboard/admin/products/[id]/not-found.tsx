import { ProductDetailFallback } from "@/components/dashboard/admin/products/detail/product-detail-fallback";

export default function AdminProductDetailsNotFound() {
  return (
    <ProductDetailFallback
      variant="not-found"
      title="Product not found"
      message="This product does not exist or the link is not valid."
    />
  );
}
