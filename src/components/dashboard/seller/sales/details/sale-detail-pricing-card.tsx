import { Wallet } from "lucide-react";

import { Separator } from "@/components/ui/separator";

import { formatSaleAmount } from "../sales-utils";
import type { SellerSaleDetail } from "./types";

type SaleDetailPricingCardProps = {
  pricing: SellerSaleDetail["pricing"];
};

export function SaleDetailPricingCard({ pricing }: SaleDetailPricingCardProps) {
  return (
    <section
      aria-labelledby="sale-pricing-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Wallet className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="sale-pricing-heading"
          className="text-base font-semibold tracking-tight sm:text-lg"
        >
          Pricing Breakdown
        </h2>
      </div>

      <dl className="mt-4 flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Regular price</dt>
          <dd className="font-medium tabular-nums">
            {formatSaleAmount(pricing.regularPrice)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Discount</dt>
          <dd className="font-medium tabular-nums">
            {pricing.discount > 0
              ? `-${formatSaleAmount(pricing.discount)}`
              : formatSaleAmount(0)}
          </dd>
        </div>

        <Separator />

        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Gross Sale</dt>
          <dd className="font-medium tabular-nums">
            {formatSaleAmount(pricing.finalAmount)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Platform Commission (10%)</dt>
          <dd className="font-medium tabular-nums text-muted-foreground">
            -{formatSaleAmount(pricing.commissionAmount)}
          </dd>
        </div>

        <Separator />

        <div className="flex items-center justify-between gap-4 text-base">
          <dt className="font-semibold">Net Earnings (90%)</dt>
          <dd className="font-bold tabular-nums text-primary">
            {formatSaleAmount(pricing.netEarnings)}
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-xs text-muted-foreground">
        Calculated from the order&apos;s final sale amount.
      </p>
    </section>
  );
}
