import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PurchaseDetail } from "@/components/dashboard/shared/purchase-detail";

export const metadata: Metadata = {
  title: "Purchase Details | PixelMart",
  description: "View your order, payment, and review details on PixelMart.",
};

type SellerPurchaseDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function SellerPurchaseDetailsPage({
  params,
}: SellerPurchaseDetailsPageProps) {
  const { id } = await params;
  const orderId = id.trim();

  if (!orderId) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <PurchaseDetail id={orderId} backHref="/dashboard/seller/purchases" />
    </div>
  );
}
