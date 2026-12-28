import type { Metadata } from "next";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  parseReviewPage,
  parseReviewRating,
  parseReviewSort,
  SellerReviews,
  type ReviewsMeta,
  type ReviewRatingFilter,
  type ReviewsResponse,
  type ReviewSort,
  type SellerReviewItem,
  type SellerReviewSummary,
  type SellerReviewSummaryResponse,
} from "@/components/dashboard/seller/reviews";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

export const metadata: Metadata = {
  title: "Reviews | PixelMart",
  description: "View and filter reviews on your products on PixelMart.",
};

type SummaryFetchResult = {
  summary: SellerReviewSummary;
  error: string | null;
};

type ReviewsFetchResult = {
  items: SellerReviewItem[];
  meta: ReviewsMeta;
  error: string | null;
};

type ReviewsQuery = {
  q: string;
  rating: ReviewRatingFilter;
  sort: ReviewSort;
  page: number;
};

const EMPTY_SUMMARY: SellerReviewSummary = {
  totalReviews: 0,
  averageRating: 0,
  lowRatingCount: 0,
  ratingDistribution: [5, 4, 3, 2, 1].map((rating) => ({ rating, count: 0 })),
};

const EMPTY_META: ReviewsMeta = {
  totalCount: 0,
  currentPage: 1,
  totalPages: 0,
  pageSize: 8,
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

async function getReviewSummary(): Promise<SummaryFetchResult> {
  try {
    const token = await getJwtInServer();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/summary`;
    const res = await fetcher(url, token, "GET", undefined, "no-store");
    const json = (await res.json().catch(() => null)) as
      | SellerReviewSummaryResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        summary: EMPTY_SUMMARY,
        error: json?.message || "Failed to load review summary.",
      };
    }

    return { summary: json.data, error: null };
  } catch (error) {
    console.error("Failed to fetch seller review summary:", error);
    return {
      summary: EMPTY_SUMMARY,
      error: "Failed to load review summary.",
    };
  }
}

async function getSellerReviews({
  q,
  rating,
  sort,
  page,
}: ReviewsQuery): Promise<ReviewsFetchResult> {
  try {
    const token = await getJwtInServer();
    const params = new URLSearchParams();
    params.set("q", q);
    params.set("rating", rating);
    params.set("sort", sort);
    params.set("page", String(page));
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/reviews?${params.toString()}`;
    const res = await fetcher(url, token, "GET", undefined, "no-store");
    const json = (await res.json().catch(() => null)) as
      | ReviewsResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        items: [],
        meta: EMPTY_META,
        error: json?.message || "Failed to load reviews.",
      };
    }

    return { items: json.data.items, meta: json.data.meta, error: null };
  } catch (error) {
    console.error("Failed to fetch seller reviews:", error);
    return {
      items: [],
      meta: EMPTY_META,
      error: "Failed to load reviews.",
    };
  }
}

export default async function SellerReviewsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = getQueryValue(params.q).trim();
  const rating = parseReviewRating(getQueryValue(params.rating));
  const sort = parseReviewSort(getQueryValue(params.sort));
  const page = parseReviewPage(getQueryValue(params.page));

  const [summaryResult, reviewsResult] = await Promise.all([
    getReviewSummary(),
    getSellerReviews({ q, rating, sort, page }),
  ]);

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
        <p className="text-sm text-muted-foreground">
          View and filter reviews on your products. You cannot edit or delete
          customer reviews.
        </p>
      </header>

      <SellerReviews
        searchParams={params}
        summary={summaryResult.summary}
        summaryError={summaryResult.error}
        items={reviewsResult.items}
        meta={reviewsResult.meta}
        reviewsError={reviewsResult.error}
      />
    </div>
  );
}
