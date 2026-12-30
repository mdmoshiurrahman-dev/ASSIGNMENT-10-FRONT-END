import { Percent, Wallet } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import { formatCurrency } from "../order-utils";
import { OrderDetailCardHeader } from "./order-detail-card-header";
import type { AdminOrderDetail } from "./types";

type OrderDetailPricingCardProps = {
  order: AdminOrderDetail;
  className?: string;
};

type PriceRowProps = {
  label: string;
  value: string;
  valueClassName?: string;
};

function PriceRow({ label, value, valueClassName }: PriceRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          "font-medium text-foreground tabular-nums",
          valueClassName,
        )}
      >
        {value}
      </dd>
    </div>
  );
}

export function OrderDetailPricingCard({
  order,
  className,
}: OrderDetailPricingCardProps) {
  const { pricing } = order;
  const hasDiscount = pricing.discountTotal > 0;
  const sellerShare = Math.max(100 - pricing.commissionRate, 0);

  return (
    <Card className={cn(className)}>
      <OrderDetailCardHeader
        icon={Wallet}
        title="Pricing & Earnings"
        description="Order snapshot locked at the time of purchase."
      />

      <CardContent className="flex flex-col gap-5">
        <dl className="flex flex-col gap-3 text-sm">
          <PriceRow
            label="Regular price"
            value={formatCurrency(pricing.regularPrice)}
          />
          <PriceRow
            label="Discount price"
            value={
              pricing.discountPrice === null
                ? "No discount"
                : formatCurrency(pricing.discountPrice)
            }
          />
          <PriceRow
            label="Subtotal"
            value={formatCurrency(pricing.subtotal)}
          />
          <PriceRow
            label="Discount total"
            value={
              hasDiscount
                ? `-${formatCurrency(pricing.discountTotal)}`
                : formatCurrency(0)
            }
            valueClassName={
              hasDiscount
                ? "text-emerald-600 dark:text-emerald-400"
                : undefined
            }
          />

          <Separator />

          <div className="flex items-center justify-between gap-4 text-base">
            <dt className="font-semibold text-foreground">Final amount</dt>
            <dd className="font-bold text-foreground tabular-nums">
              {formatCurrency(pricing.finalAmount)}
            </dd>
          </div>
        </dl>

        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="flex items-center gap-2">
            <Percent
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Earnings split
            </p>
          </div>

          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-background/70 p-3">
              <dt className="text-xs text-muted-foreground">
                Platform commission ({pricing.commissionRate}%)
              </dt>
              <dd className="mt-1 text-base font-semibold text-foreground tabular-nums">
                {formatCurrency(pricing.commissionAmount)}
              </dd>
            </div>

            <div className="rounded-lg border border-primary/15 bg-primary/[0.06] p-3">
              <dt className="text-xs text-muted-foreground">
                Seller net earnings ({sellerShare}%)
              </dt>
              <dd className="mt-1 text-base font-semibold text-primary tabular-nums">
                {formatCurrency(pricing.netEarnings)}
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Calculated from the order&apos;s final amount at the time of
          purchase.
        </p>
      </CardContent>
    </Card>
  );
}
