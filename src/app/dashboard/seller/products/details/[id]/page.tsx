import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { parsePage } from "@/components/dashboard/seller/products";
import {
  parseSellerOrderFilterStatus,
  ProductDangerZone,
  ProductDetailHeader,
  ProductDetailInfo,
  ProductDetailMedia,
  ProductDigitalFileCard,
  ProductOrdersSection,
  ProductPricingCard,
  ProductStatusBanner,
  ProductSummaryCards,
  SELLER_ORDERS_PAGE_SIZE,
  type SellerOrder,
  type SellerOrderFilters,
  type SellerOrdersMeta,
  type SellerOrdersResponse,
  type SellerProductDetail,
  type SellerProductDetailResponse,
} from "@/components/dashboard/seller/products/details";
import { buttonVariants } from "@/components/ui/button";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import { cn } from "@/lib/utils";

type SellerProductDetailsPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    orderStatus?: string | string[];
    orderPage?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

async function getProductDetails(
  id: string,
): Promise<SellerProductDetail | null> {
  const normalizedId = id.trim();

  if (!normalizedId) {
    return null;
  }

  try {
    const token = await getJwtInServer();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products/${encodeURIComponent(normalizedId)}`;
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (!res.ok) {
      return null;
    }

    const json = (await res
      .json()
      .catch(() => null)) as SellerProductDetailResponse | null;

    if (!json?.success || !json.data) {
      return null;
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch seller product details:", error);
    return null;
  }
}

type ProductOrdersFetchResult = {
  orders: SellerOrder[];
  meta: SellerOrdersMeta;
  error: string | null;
};

async function getProductOrders(
  productId: string,
  filters: SellerOrderFilters,
): Promise<ProductOrdersFetchResult> {
  const normalizedId = productId.trim();
  const emptyMeta: SellerOrdersMeta = {
    totalCount: 0,
    currentPage: 1,
    totalPages: 0,
    pageSize: SELLER_ORDERS_PAGE_SIZE,
  };

  if (!normalizedId) {
    return { orders: [], meta: emptyMeta, error: "Failed to load orders." };
  }

  const query = new URLSearchParams();
  query.set("status", filters.status);
  query.set("page", String(filters.page));
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products/${encodeURIComponent(normalizedId)}/orders?${query.toString()}`;

  try {
    const token = await getJwtInServer();
    const res = await fetcher(url, token, "GET", undefined, "no-store");
    const json = (await res.json().catch(() => null)) as
      | SellerOrdersResponse
      | null;

    if (!res.ok || !json?.success || !Array.isArray(json.data) || !json.meta) {
      return {
        orders: [],
        meta: emptyMeta,
        error: json?.message || "Failed to load orders.",
      };
    }

    return { orders: json.data, meta: json.meta, error: null };
  } catch (error) {
    console.error("Failed to fetch seller product orders:", error);
    return {
      orders: [],
      meta: emptyMeta,
      error: "Failed to load orders. Please try again.",
    };
  }
}

export default async function SellerProductDetailsPage({
  params,
  searchParams,
}: SellerProductDetailsPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);

  const orderStatus = parseSellerOrderFilterStatus(
    getQueryValue(query.orderStatus),
  );
  const orderPage = parsePage(getQueryValue(query.orderPage));

  const [product, ordersResult] = await Promise.all([
    getProductDetails(id),
    getProductOrders(id, {
      status: orderStatus,
      page: orderPage,
    }),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <Link
        href="/dashboard/seller/products"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "w-fit cursor-pointer",
        )}
      >
        <ArrowLeft data-icon="inline-start" aria-hidden="true" />
        Back to My Products
      </Link>

      <ProductDetailHeader product={product} />

      <ProductStatusBanner
        status={product.status}
        rejectionReason={product.rejectionReason}
      />

      <ProductSummaryCards product={product} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-5">
          <ProductDetailMedia
            thumbnail={product.thumbnail}
            previewImages={product.previewImages}
            title={product.title}
          />
          <ProductDetailInfo product={product} />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <ProductPricingCard product={product} />
          <ProductDigitalFileCard file={product.digitalFile} />
        </div>
      </div>

      <ProductOrdersSection
        orders={ordersResult.orders}
        meta={ordersResult.meta}
        status={orderStatus}
        error={ordersResult.error}
      />

      <ProductDangerZone product={product} />
    </div>
  );
}
