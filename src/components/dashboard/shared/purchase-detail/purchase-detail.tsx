import { notFound } from "next/navigation";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Card, CardContent } from "@/components/ui/card";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

import { DownloadSection } from "./download-section";
import { dummyPurchaseReview } from "./dummy-review";
import { PriceSummary } from "./price-summary";
import { ProductCard } from "./product-card";
import { PurchaseDetailHeader } from "./purchase-detail-header";
import { PurchaseDetailRetryButton } from "./purchase-detail-retry-button";
import { ReviewSection } from "./review-section";
import { TransactionDetails } from "./transaction-details";
import type { PurchaseDetailData } from "./types";

export type PurchaseDetailProps = {
  id: string;
};

type PurchaseDetailApiResponse = {
  success?: boolean;
  message?: string;
  data?: PurchaseDetailData;
};

type PurchaseDetailResult =
  | { status: "ok"; details: PurchaseDetailData }
  | { status: "not-found" }
  | { status: "error"; message: string };

async function getPurchaseDetail(id: string): Promise<PurchaseDetailResult> {
  try {
    const token = await getJwtInServer();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders/my/${encodeURIComponent(id)}`;
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    const json = (await res.json().catch(() => null)) as
      | PurchaseDetailApiResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message:
          json?.message || "Failed to load purchase details. Please try again.",
      };
    }

    return { status: "ok", details: json.data };
  } catch (error) {
    console.error("Failed to fetch purchase details:", error);
    return {
      status: "error",
      message: "Failed to load purchase details. Please try again.",
    };
  }
}

export async function PurchaseDetail({ id }: PurchaseDetailProps) {
  const result = await getPurchaseDetail(id);

  if (result.status === "not-found") {
    notFound();
  }

  if (result.status === "error") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="flex max-w-md flex-col gap-1.5">
            <h1 className="text-lg font-semibold tracking-tight">
              Could not load purchase details
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {result.message}
            </p>
          </div>
          <PurchaseDetailRetryButton />
        </CardContent>
      </Card>
    );
  }

  const details = result.details;
  const review = dummyPurchaseReview;

  return (
    <div className="flex flex-col gap-5">
      <PurchaseDetailHeader
        status={details.paymentStatus}
        paidAt={details.paidAt}
      />

      <ProductCard product={details.product} seller={details.seller} />

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <PriceSummary pricing={details.pricing} />
        <TransactionDetails payment={details.payment} />
      </div>

      <DownloadSection />

      <ReviewSection review={review} />
    </div>
  );
}
