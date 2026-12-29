import { ENVIRONMENTVARIABLES } from "@/app/env";
import { getJwtInServer } from "@/lib/getJwtInServer";

import type {
  EarningsFetchResult,
  OverviewPeriod,
  SellerEarningsSummary,
} from "./types";

// One hour. The numbers only change when a paid order comes in.
export const EARNINGS_REVALIDATE_SECONDS = 60 * 60;

type EarningsResponse = {
  success: boolean;
  message?: string;
  data?: SellerEarningsSummary;
};

export async function getEarningsSummary(
  period: OverviewPeriod,
): Promise<EarningsFetchResult> {
  const token = await getJwtInServer();

  if (!token) {
    return { status: "error", message: "You are not signed in." };
  }

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/summary/earnings?period=${period}`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { authorization: `Bearer ${token}` },
      cache: "force-cache",
      next: { revalidate: EARNINGS_REVALIDATE_SECONDS },
    });
    const json = (await res.json().catch(() => null)) as
      | EarningsResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message ?? "Failed to load earnings.",
      };
    }

    return { status: "ok", data: json.data };
  } catch (error) {
    console.error("Failed to fetch seller earnings summary:", error);
    return { status: "error", message: "Failed to load earnings." };
  }
}
