import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import type {
  ExploreProduct,
  ExploreProductsMeta,
} from "@/components/(public)/explore/types";
import { SellerAboutSection } from "@/components/(public)/sellers/seller-about-section";
import { SellerProductsSection } from "@/components/(public)/sellers/seller-products-section";
import { SellerProfileHero } from "@/components/(public)/sellers/seller-profile-hero";
import type {
  SellerProductsResponse,
  SellerProfileData,
  SellerProfileResponse,
} from "@/components/(public)/sellers/types";
import { Button } from "@/components/ui/button";

const SELLER_PRODUCTS_PAGE_SIZE = 6;

type RawSearchParams = Record<string, string | string[] | undefined>;

type SellerProfilePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<RawSearchParams>;
};

type SellerProfileResult =
  | { status: "ok"; seller: SellerProfileData }
  | { status: "error"; message: string };

type SellerProductsResult =
  | {
      status: "ok";
      products: ExploreProduct[];
      meta: ExploreProductsMeta;
    }
  | { status: "error"; message: string };

const EMPTY_META: ExploreProductsMeta = {
  totalCount: 0,
  currentPage: 1,
  totalPages: 0,
  pageSize: SELLER_PRODUCTS_PAGE_SIZE,
};

function getParam(params: RawSearchParams, key: string) {
  const value = params[key];
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

// Fetch #1: Public Seller Profile (60-minute cache)
async function getSellerProfile(
  sellerId: string,
): Promise<SellerProfileResult> {
  try {
    const res = await fetch(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/${encodeURIComponent(sellerId)}`,
      { next: { revalidate: 3600 } },
    );

    if (!res.ok) {
      return {
        status: "error",
        message:
          res.status === 404
            ? "Seller profile not found."
            : "Failed to load seller profile. Please try again.",
      };
    }

    const json = (await res.json()) as SellerProfileResponse;
    if (!json.success || !json.data) {
      throw new Error("Invalid seller profile response");
    }

    return {
      status: "ok",
      seller: json.data,
    };
  } catch (error) {
    console.error("Failed to load seller profile:", error);
    return {
      status: "error",
      message: "Failed to load seller profile. Please try again.",
    };
  }
}

// Fetch #2: Seller Products (search + pagination only)
async function getSellerProducts(
  sellerId: string,
  { search, page }: { search: string; page: number },
): Promise<SellerProductsResult> {
  try {
    const query = new URLSearchParams();
    if (search.trim()) query.set("search", search.trim());
    if (page > 1) query.set("page", String(page));
    query.set("limit", String(SELLER_PRODUCTS_PAGE_SIZE));

    const res = await fetch(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/${encodeURIComponent(sellerId)}/products?${query.toString()}`,
      { cache: "no-store" },
    );

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const json = (await res.json()) as SellerProductsResponse;
    if (!json.success || !Array.isArray(json.data) || !json.meta) {
      throw new Error("Invalid seller products response");
    }

    return {
      status: "ok",
      products: json.data,
      meta: json.meta,
    };
  } catch (error) {
    console.error("Failed to load seller products:", error);
    return {
      status: "error",
      message: "Failed to load products. Please try again.",
    };
  }
}

type SellerStatsResponse = {
  success: boolean;
  message?: string;
  data?: {
    totalSales: number;
    totalReviews: number;
    averageRating: number;
  };
};

// Fetch #3: Public Seller Stats (60-minute cache)
async function getSellerStats(sellerId: string) {
  try {
    const res = await fetch(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/${encodeURIComponent(sellerId)}/stats`,
      { next: { revalidate: 3600 } },
    );

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const json = (await res.json()) as SellerStatsResponse;
    if (!json.success || !json.data) {
      throw new Error("Invalid seller stats response");
    }

    return json.data;
  } catch (error) {
    console.error("Failed to load seller stats:", error);
    return {
      totalSales: 0,
      totalReviews: 0,
      averageRating: 0,
    };
  }
}

export default async function SellerProfilePage({
  params,
  searchParams,
}: SellerProfilePageProps) {
  const [{ id }, rawSearchParams] = await Promise.all([params, searchParams]);

  const search = getParam(rawSearchParams, "search");
  const parsedPage = Number(getParam(rawSearchParams, "page") || "1");
  const page =
    Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1;

  const [profileResult, productsResult, statsData] = await Promise.all([
    getSellerProfile(id),
    getSellerProducts(id, { search, page }),
    getSellerStats(id),
  ]);

  if (profileResult.status === "error") {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-dashed bg-card/50 px-6 py-20 text-center">
          <h1 className="text-xl font-semibold">Seller unavailable</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {profileResult.message}
          </p>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href="/explore" />}
            className="mt-5"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Explore
          </Button>
        </div>
      </div>
    );
  }

  const products =
    productsResult.status === "ok" ? productsResult.products : [];
  const meta =
    productsResult.status === "ok" ? productsResult.meta : EMPTY_META;
  const productsError =
    productsResult.status === "error" ? productsResult.message : null;

  const seller: SellerProfileData = {
    ...profileResult.seller,
    stats: {
      totalProducts: meta.totalCount,
      totalSales: statsData.totalSales,
      averageRating: statsData.averageRating,
      totalReviews: statsData.totalReviews,
    },
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 lg:px-8">
      <div>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Explore
        </Link>
      </div>

      <SellerProfileHero seller={seller} />

      <SellerAboutSection seller={seller} />

      <SellerProductsSection
        sellerId={seller.id}
        storeName={seller.storeName}
        products={products}
        meta={meta}
        search={search}
        errorMessage={productsError}
      />
    </div>
  );
}
