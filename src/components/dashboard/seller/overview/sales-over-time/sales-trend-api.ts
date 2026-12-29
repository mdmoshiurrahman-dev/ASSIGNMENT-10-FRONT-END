import { ENVIRONMENTVARIABLES } from "@/app/env";
import { getJwtInServer } from "@/lib/getJwtInServer";

import type {
  OverviewPeriod,
  SalesTrendFetchResult,
  SellerSalesTrendSummary,
} from "../types";

// One hour. The numbers only change when a paid order comes in.
export const SALES_TREND_REVALIDATE_SECONDS = 60 * 60;

type SalesTrendResponse = {
  success: boolean;
  message?: string;
  data?: SellerSalesTrendSummary;
};

export async function getSalesTrendSummary(
  period: OverviewPeriod,
): Promise<SalesTrendFetchResult> {
  const token = await getJwtInServer();

  if (!token) {
    return { status: "error", message: "You are not signed in." };
  }

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/summary/sales?period=${period}`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { authorization: `Bearer ${token}` },
      cache: "force-cache",
      next: { revalidate: SALES_TREND_REVALIDATE_SECONDS },
    });
    const json = (await res.json().catch(() => null)) as
      | SalesTrendResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message ?? "Failed to load sales.",
      };
    }

    return { status: "ok", data: json.data };
  } catch (error) {
    console.error("Failed to fetch seller sales trend summary:", error);
    return { status: "error", message: "Failed to load sales." };
  }
}
