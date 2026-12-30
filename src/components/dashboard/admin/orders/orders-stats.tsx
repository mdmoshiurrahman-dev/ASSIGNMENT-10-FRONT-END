import { Ban, CircleCheck, CircleX, ShoppingBag } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { OrdersStats as OrdersStatsData } from "./types";

const STAT_CARDS = [
  {
    key: "total",
    label: "Total orders",
    icon: ShoppingBag,
    iconClassName: "bg-primary/10 text-primary",
  },
  {
    key: "paid",
    label: "Paid",
    icon: CircleCheck,
    iconClassName:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "failed",
    label: "Failed",
    icon: CircleX,
    iconClassName: "bg-destructive/10 text-destructive",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    icon: Ban,
    iconClassName: "bg-muted text-muted-foreground",
  },
] as const;

type OrdersStatsProps = {
  stats: OrdersStatsData;
};

export function OrdersStats({ stats }: OrdersStatsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {STAT_CARDS.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.key} size="sm" className="py-0">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {card.label}
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {stats[card.key].toLocaleString()}
                </p>
              </div>
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-xl",
                  card.iconClassName,
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
