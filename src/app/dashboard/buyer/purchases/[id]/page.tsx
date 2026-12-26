import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ReceiptText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type BuyerPurchaseDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BuyerPurchaseDetailsPage({
  params,
}: BuyerPurchaseDetailsPageProps) {
  const { id } = await params;
  const orderId = id.trim();

  if (!orderId) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <Button
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={<Link href="/dashboard/buyer/purchases" />}
        className="w-fit"
      >
        <ArrowLeft data-icon="inline-start" aria-hidden="true" />
        Back to My Purchases
      </Button>

      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Purchase Details</h1>
        <p className="text-sm text-muted-foreground">
          Order ID:{" "}
          <span className="font-mono break-all text-foreground">
            {orderId}
          </span>
        </p>
      </header>

      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ReceiptText className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold">Order details</h2>
            <p className="max-w-sm text-sm break-words text-muted-foreground">
              Product and payment details for order{" "}
              <span className="font-mono break-all text-foreground">
                {orderId}
              </span>{" "}
              will appear here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
