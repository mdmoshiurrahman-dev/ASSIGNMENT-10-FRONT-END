import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  CustomerReviews,
  type MarketplaceReview,
} from "@/components/(public)/home/customer-reviews";

type MarketplaceReviewsResponse = {
  success: boolean;
  data: MarketplaceReview[];
};

async function getMarketplaceReviews(): Promise<MarketplaceReview[]> {
  try {
    const res = await fetch(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/marketplace-reviews`,
      { cache: "no-store" },
    );
    if (!res.ok) return [];

    const json = (await res.json()) as MarketplaceReviewsResponse;
    if (!json?.success || !Array.isArray(json.data)) return [];

    return json.data;
  } catch (error) {
    console.error("Failed to fetch marketplace reviews:", error);
    return [];
  }
}

async function LoadCustomerReviews() {
  const reviews = await getMarketplaceReviews();
  return <CustomerReviews initialReviews={reviews} />;
}
export default LoadCustomerReviews;
