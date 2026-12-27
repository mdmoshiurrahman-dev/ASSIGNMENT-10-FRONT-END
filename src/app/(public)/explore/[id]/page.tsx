import { notFound } from "next/navigation";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ProductDetailError } from "@/components/(public)/explore/product-detail-error";
import type {
  ProductDetail,
  ProductDetailResponse,
  ProductDetailReview,
  ProductPaymentStatus,
} from "@/components/(public)/explore/product-detail-types";
import { ProductDetailView } from "@/components/(public)/explore/product-detail-view";
import type { PurchaseReview } from "@/components/dashboard/shared/purchase-detail/types";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type ExploreProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

type ProductDetailResult =
  | {
      status: "ok";
      product: ProductDetail;
      reviews: ProductDetailReview[];
      myReview: PurchaseReview | null;
      whiteList: { status: boolean };
      paymentStatus: ProductPaymentStatus;
    }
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
    const paymentStatusUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders/payment-status/${encodeURIComponent(normalizedId)}`;
    const reviewsUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/reviews/product/${encodeURIComponent(normalizedId)}`;
    const myReviewUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/reviews/my/${encodeURIComponent(normalizedId)}`;
    const [
      res,
      whiteListRes,
      paymentStatusRes,
      reviewsRes,
      myReviewRes,
    ] = await Promise.all([
      await fetcher(url, undefined, "GET", undefined, "no-store"),
      await fetcher(
        whiteListUrl,
        token as string,
        "GET",
        undefined,
        "no-store",
      ),
      await fetcher(
        paymentStatusUrl,
        token as string,
        "GET",
        undefined,
        "no-store",
      ),
      await fetcher(reviewsUrl, undefined, "GET", undefined, "no-store"),
      await fetcher(
        myReviewUrl,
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
    const paymentStatusJson = (await paymentStatusRes
      .json()
      .catch(() => null)) as {
      success?: boolean;
      paid?: boolean;
      _id?: string | null;
      paidAt?: string | null;
    } | null;
    const paymentStatus: ProductPaymentStatus =
      paymentStatusRes.ok && paymentStatusJson?.success
        ? {
            paid: paymentStatusJson.paid === true,
            _id: paymentStatusJson._id ?? null,
            paidAt: paymentStatusJson.paidAt ?? null,
          }
        : { paid: false, _id: null, paidAt: null };
    const reviewsJson = (await reviewsRes.json().catch(() => null)) as {
      success?: boolean;
      data?: ProductDetailReview[];
    } | null;
    const reviews =
      reviewsRes.ok && reviewsJson?.success && Array.isArray(reviewsJson.data)
        ? reviewsJson.data
        : [];
    const myReviewJson = (await myReviewRes.json().catch(() => null)) as {
      success?: boolean;
      data?: PurchaseReview | null;
    } | null;
    const myReview =
      myReviewRes.ok && myReviewJson?.success ? (myReviewJson.data ?? null) : null;
    if (!json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message || "Failed to load product. Please try again.",
      };
    }
    return {
      status: "ok",
      product: json.data,
      reviews,
      myReview,
      whiteList,
      paymentStatus,
    };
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
    <ProductDetailView
      whiteList={result.whiteList}
      product={result.product}
      paymentStatus={result.paymentStatus}
      reviews={result.reviews}
      myReview={result.myReview}
    />
  );
}
