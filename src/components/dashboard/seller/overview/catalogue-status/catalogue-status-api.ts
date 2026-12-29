import { ENVIRONMENTVARIABLES } from "@/app/env";
import { getJwtInServer } from "@/lib/getJwtInServer";

import type {
  CatalogueStatusFetchResult,
  CatalogueStatusSummary,
} from "./catalogue-status-types";

// One hour. The numbers only change when a product is added or reviewed,
// so this is enough.
export const CATALOGUE_STATUS_REVALIDATE_SECONDS = 60 * 60;

type CatalogueStatusResponse = {
  success: boolean;
  message?: string;
  data?: CatalogueStatusSummary;
};

export async function getCatalogueStatusSummary(): Promise<CatalogueStatusFetchResult> {
  const token = await getJwtInServer();

  if (!token) {
    return { status: "error", message: "You are not signed in." };
  }

  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/summary/products`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { authorization: `Bearer ${token}` },
      cache: "force-cache",
      next: { revalidate: CATALOGUE_STATUS_REVALIDATE_SECONDS },
    });
    const json = (await res.json().catch(() => null)) as
      | CatalogueStatusResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message ?? "Failed to load product status.",
      };
    }

    return { status: "ok", data: json.data };
  } catch (error) {
    console.error("Failed to fetch seller product status summary:", error);
    return {
      status: "error",
      message: "Failed to load product status.",
    };
  }
}
