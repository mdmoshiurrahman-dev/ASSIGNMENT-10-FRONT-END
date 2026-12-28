import { BadgeDollarSign, Percent, Wallet } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { formatSaleAmount } from "../sales-utils";
import type { SellerSaleDetail } from "./types";

type SaleDetailSummaryProps = {
  pricing: SellerSaleDetail["pricing"];
};

export function SaleDetailSummary({ pricing }: SaleDetailSummaryProps) {
  const cards = [
    {
      label: "Net Earnings (90%)",
      value: formatSaleAmount(pricing.netEarnings),
      hint: "After 10% platform fee",
      icon: Wallet,
      highlight: true,
    },
    {
      label: "Gross Sale",
      value: formatSaleAmount(pricing.finalAmount),
      hint: "Buyer paid total",
      icon: BadgeDollarSign,
      highlight: false,
    },
    {
      label: "Platform Commission (10%)",
      value: formatSaleAmount(pricing.commissionAmount),
      hint: "Platform fee",
      icon: Percent,
      highlight: false,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.label} size="sm">
            <CardContent className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {card.label}
                </p>
                <p
                  className={
                    card.highlight
                      ? "mt-0.5 truncate text-base font-semibold tracking-tight text-primary"
                      : "mt-0.5 truncate text-base font-semibold tracking-tight text-foreground"
                  }
                >
                  {card.value}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {card.hint}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
