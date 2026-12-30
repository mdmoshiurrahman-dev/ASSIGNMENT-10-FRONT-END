import { MyPurchases } from "@/components/dashboard/shared/my-purchases";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Purchases | PixelMart",
  description: "View your paid purchases and payment summary on PixelMart.",
};

export default async function SellerPurchasesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">My Purchases</h1>
        <p className="text-sm text-muted-foreground">
          View your paid orders and payment details.
        </p>
      </header>

      <MyPurchases
        searchParams={searchParams}
        basePath="/dashboard/seller/purchases"
      />
    </div>
  );
}
