import { getDummyProductDetail } from "@/components/(public)/explore/product-detail-data";
import { ProductDetailView } from "@/components/(public)/explore/product-detail-view";

type ExploreProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ExploreProductDetailPage({
  params,
}: ExploreProductDetailPageProps) {
  const { id } = await params;
  const product = getDummyProductDetail(id);

  return <ProductDetailView product={product} />;
}
