import { ENVIRONMENTVARIABLES } from "@/app/env";
import { getJwtInServer } from "@/lib/getJwtInServer";

import type {
  OverviewPeriod,
  SellerTopProductsSummary,
  TopProductsFetchResult,
} from "./types";

// One hour. The numbers only change when a paid order comes in.
export const TOP_PRODUCTS_REVALIDATE_SECONDS = 60 * 60;

type TopProductsResponse = {
  success: boolean;
  message?: string;
  data?: SellerTopProductsSummary;
};

export async function getTopProductsSummary(
  period: OverviewPeriod,
): Promise<TopProductsFetchResult> {
  const token = await getJwtInServer();

  if (!token) {
    return { status: "error", message: "You are not signed in." };
  }

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/summary/top-products?period=${period}`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { authorization: `Bearer ${token}` },
      cache: "force-cache",
      next: { revalidate: TOP_PRODUCTS_REVALIDATE_SECONDS },
    });
    const json = (await res.json().catch(() => null)) as
      | TopProductsResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message ?? "Failed to load top products.",
      };
    }

    return { status: "ok", data: json.data };
  } catch (error) {
    console.error("Failed to fetch seller top products summary:", error);
    return { status: "error", message: "Failed to load top products." };
  }
}
