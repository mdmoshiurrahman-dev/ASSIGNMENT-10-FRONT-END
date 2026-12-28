import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { SaleDetail } from "@/components/dashboard/seller/sales/details";
import type { SellerSaleDetail } from "@/components/dashboard/seller/sales/details";
import { SalesError } from "@/components/dashboard/seller/sales";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

export const metadata: Metadata = {
  title: "Sale Details | PixelMart",
  description: "View the details of a paid sale on PixelMart.",
};

type SellerSaleDetailsPageProps = {
  params: Promise<{ id: string }>;
};

type SellerSaleDetailApiResponse = {
  success?: boolean;
  message?: string;
  data?: SellerSaleDetail;
};

type SellerSaleDetailResult =
  | { status: "ok"; sale: SellerSaleDetail }
  | { status: "not-found" }
  | { status: "error"; message: string };

async function getSaleDetail(id: string): Promise<SellerSaleDetailResult> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders/seller/sales/${encodeURIComponent(id)}`;

  try {
    const token = await getJwtInServer();

    if (!token) {
      return {
        status: "error",
        message: "Your session has expired. Please log in again.",
      };
    }

    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    const json = (await res.json().catch(() => null)) as
      | SellerSaleDetailApiResponse
      | null;

    if (!res.ok || !json?.success || !json.data) {
      return {
        status: "error",
        message: json?.message || "Failed to load sale detail.",
      };
    }

    return { status: "ok", sale: json.data };
  } catch (error) {
    console.error("Failed to fetch sale detail:", error);
    return {
      status: "error",
      message: "Failed to load sale detail. Please try again.",
    };
  }
}

export default async function SellerSaleDetailsPage({
  params,
}: SellerSaleDetailsPageProps) {
  const { id } = await params;
  const orderId = id.trim();

  if (!orderId) {
    notFound();
  }

  const result = await getSaleDetail(orderId);

  if (result.status === "not-found") {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      {result.status === "error" ? (
        <SalesError message={result.message} />
      ) : (
        <SaleDetail sale={result.sale} />
      )}
    </div>
  );
}
