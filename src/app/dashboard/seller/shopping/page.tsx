import type { Metadata } from "next";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { BuyerOverview } from "@/components/dashboard/buyer/buyer-overview";
import type { PurchaseItem } from "@/components/dashboard/shared/my-purchases/types";
import { getJwtInServer } from "@/lib/getJwtInServer";

export const metadata: Metadata = {
  title: "Shopping Summary | PixelMart",
  description: "Track your personal spending and recent purchases on PixelMart.",
};

type BuyerOverviewResponse = {
  success: boolean;
  data: {
    totalPurchases: number;
    totalSpent: number;
    lastPurchaseDate: string | null;
    recentPurchases: PurchaseItem[];
  };
};

function formatShortDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

async function getShoppingSummary() {
  try {
    const token = await getJwtInServer();
    if (!token) return null;

    const res = await fetch(
      `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders/buyer-overview`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      },
    );
    if (!res.ok) return null;

    const json = (await res.json()) as BuyerOverviewResponse;
    if (!json?.success || !json.data) return null;

    return json.data;
  } catch (error) {
    console.error("Failed to fetch shopping summary:", error);
    return null;
  }
}

export default async function SellerShoppingSummaryPage() {
  const overview = await getShoppingSummary();

  return (
    <BuyerOverview
      title="Shopping Summary"
      purchasesBasePath="/dashboard/seller/purchases"
      totalPurchases={overview?.totalPurchases ?? 0}
      totalSpent={overview?.totalSpent ?? 0}
      lastPurchaseDate={formatShortDate(overview?.lastPurchaseDate ?? null)}
      recentPurchases={overview?.recentPurchases ?? []}
    />
  );
}
