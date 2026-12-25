import { notFound } from "next/navigation";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ProductDetailError } from "@/components/(public)/explore/product-detail-error";
import type {
  ProductDetail,
  ProductDetailResponse,
} from "@/components/(public)/explore/product-detail-types";
import { ProductDetailView } from "@/components/(public)/explore/product-detail-view";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type ExploreProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

type ProductDetailResult =
  | { status: "ok"; product: ProductDetail; whiteList: { status: boolean } }
  | { status: "not-found" }
  | { status: "error"; message: string };

async function getProductDetail(id: string): Promise<ProductDetailResult> {
  const token = await getJwtInServer();
  const normalizedId = id.trim();

  if (!normalizedId) {
    return { status: "not-found" };
  }

  try {
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/products/${encodeURIComponent(normalizedId)}`;
    const whiteListUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/whiteList/${id}`;
    const [res, whiteListRes] = await Promise.all([
      await fetcher(url, undefined, "GET", undefined, "no-store"),
      await fetcher(
        whiteListUrl,
        token as string,
        "GET",
        undefined,
        "no-store",
      ),
    ]);
    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    const json = (await res
      .json()
      .catch(() => null)) as ProductDetailResponse | null;
    const whiteList = await whiteListRes.json();
    if (!json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message || "Failed to load product. Please try again.",
      };
    }
    return { status: "ok", product: json.data, whiteList };
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return {
      status: "error",
      message: "Failed to load product. Please try again.",
    };
  }
}

export default async function ExploreProductDetailPage({
  params,
}: ExploreProductDetailPageProps) {
  const { id } = await params;
  const result = await getProductDetail(id);

  if (result.status === "not-found") {
    notFound();
  }

  if (result.status === "error") {
    return (
      <ProductDetailError
        title="Could not load product"
        message={result.message}
      />
    );
  }

  return (
    <ProductDetailView whiteList={result.whiteList} product={result.product} />
  );
}
