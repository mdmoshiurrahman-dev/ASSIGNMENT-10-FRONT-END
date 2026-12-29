import type { Metadata } from "next";

import { SellerSales } from "@/components/dashboard/seller/sales";

export const metadata: Metadata = {
  title: "Sales | PixelMart",
  description: "View all paid sales across your products on PixelMart.",
};

export default function SellerSalesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Sales</h1>
        <p className="text-sm text-muted-foreground">
          View all paid sales across your products.
        </p>
      </header>

      <SellerSales searchParams={searchParams} />
    </div>
  );
}
