import { Wallet } from "lucide-react";

import { Separator } from "@/components/ui/separator";

import { formatAmount } from "./purchase-detail-utils";
import type { PurchaseDetailData } from "./types";

type PriceSummaryProps = {
  pricing: PurchaseDetailData["pricing"];
};

export function PriceSummary({ pricing }: PriceSummaryProps) {
  return (
    <section
      aria-labelledby="price-summary-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Wallet className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="price-summary-heading"
          className="text-base font-semibold tracking-tight sm:text-lg"
        >
          Price Summary
        </h2>
      </div>

      <dl className="mt-4 flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="font-medium tabular-nums">
            {formatAmount(pricing.subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Discount</dt>
          <dd className="font-medium tabular-nums">
            {pricing.discountTotal > 0
              ? `-${formatAmount(pricing.discountTotal)}`
              : formatAmount(0)}
          </dd>
        </div>

        <Separator />

        <div className="flex items-center justify-between gap-4 text-base">
          <dt className="font-semibold">Total paid</dt>
          <dd className="font-bold tabular-nums text-primary">
            {formatAmount(pricing.finalAmount)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 text-sm">
        <span className="text-muted-foreground">Phone number</span>
        <span className="font-medium">{pricing.phone}</span>
      </div>
    </section>
  );
}
