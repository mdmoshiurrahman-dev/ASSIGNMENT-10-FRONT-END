import { notFound } from "next/navigation";

import { ProductDetailDescription } from "@/components/dashboard/admin/products/detail/product-detail-description";
import { ProductDetailFallback } from "@/components/dashboard/admin/products/detail/product-detail-fallback";
import { ProductDetailFileCard } from "@/components/dashboard/admin/products/detail/product-detail-file-card";
import { ProductDetailHeader } from "@/components/dashboard/admin/products/detail/product-detail-header";
import { ProductDetailInfoCard } from "@/components/dashboard/admin/products/detail/product-detail-info-card";
import { ProductDetailMedia } from "@/components/dashboard/admin/products/detail/product-detail-media";
import { ProductDetailSellerCard } from "@/components/dashboard/admin/products/detail/product-detail-seller-card";
import { ProductModerationPanel } from "@/components/dashboard/admin/products/detail/product-moderation-panel";
import { ProductRejectionCard } from "@/components/dashboard/admin/products/detail/product-rejection-card";
import { BackButton } from "@/components/dashboard/admin/users/back-to-users-button";
import { getJwtInServer } from "@/lib/getJwtInServer";
import { ENVIRONMENTVARIABLES } from "@/app/env";
import { fetcher } from "@/lib/fetcher";
import { AdminProductDetailResponse } from "@/components/dashboard/admin/products";

type AdminProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

type ProductDetailsResult =
  | { status: "not-found" }
  | { status: "error"; message: string }
  | {
      status: "ok";
      product: NonNullable<AdminProductDetailResponse["data"]>;
    };

const productDetails = async (id: string): Promise<ProductDetailsResult> => {
  const normalizedId = id.trim();

  if (!normalizedId) {
    return { status: "not-found" };
  }

  try {
    const token = await getJwtInServer();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/products/${encodeURIComponent(normalizedId)}`;
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    const json = (await res
      .json()
      .catch(() => null)) as AdminProductDetailResponse | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message || "Failed to load product. Please try again.",
      };
    }

    return {
      status: "ok",
      product: json.data,
    };
  } catch (error) {
    console.error("Failed to fetch product details:", error);
    return {
      status: "error",
      message: "Failed to load product. Please try again.",
    };
  }
};

export default async function AdminProductDetailsPage({
  params,
}: AdminProductDetailsPageProps) {
  const { id } = await params;
  const result = await productDetails(id);
  if (result.status === "not-found") {
    notFound();
  }

  if (result.status === "error") {
    return (
      <ProductDetailFallback
        variant="error"
        title="Could not load product"
        message={result.message as string}
      />
    );
  }

  const { product } = result;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="/dashboard/admin/products" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <ProductDetailHeader
          product={product}
          className="order-1 lg:col-start-1 lg:row-start-1"
        />

        <div className="contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:gap-5 lg:self-start">
          <ProductModerationPanel product={product} className="order-2" />
          <ProductDetailSellerCard
            product={product}
            className="order-4 lg:order-none"
          />
          <ProductDetailInfoCard
            product={product}
            className="order-5 lg:order-none"
          />
        </div>

        <div className="order-3 flex min-w-0 flex-col gap-5 lg:col-start-1 lg:row-start-2">
          {product.status === "rejected" ? (
            <ProductRejectionCard product={product} />
          ) : null}
          <ProductDetailMedia product={product} />
          <ProductDetailDescription product={product} />
          <ProductDetailFileCard product={product} />
        </div>
      </div>
    </div>
  );
}
