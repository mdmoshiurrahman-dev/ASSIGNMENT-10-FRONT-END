import { BadgeDollarSign, CalendarDays, ShoppingBag, Tag } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { formatPrice, formatShortDate } from "../product-utils";
import type { SellerProductDetail } from "./types";

type ProductSummaryCardsProps = {
  product: SellerProductDetail;
};

export function ProductSummaryCards({ product }: ProductSummaryCardsProps) {
  const sellingPrice = product.discountPrice ?? product.regularPrice;

  const cards = [
    {
      label: "Total paid sales",
      value: product.totalSales.toLocaleString("en-US"),
      hint: product.totalSales === 1 ? "Paid order" : "Paid orders",
      icon: ShoppingBag,
    },
    {
      label: "Selling price",
      value: formatPrice(sellingPrice),
      hint:
        product.discountPrice !== null ? "Discount applied" : "Regular price",
      icon: BadgeDollarSign,
    },
    {
      label: "Category",
      value: product.category,
      hint: "Storefront category",
      icon: Tag,
    },
    {
      label: "Last updated",
      value: formatShortDate(product.updatedAt),
      hint: "Listing update date",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                <p className="mt-0.5 truncate text-base font-semibold tracking-tight text-foreground">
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
