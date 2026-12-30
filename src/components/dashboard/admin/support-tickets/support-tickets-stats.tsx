import { CheckCircle2, Clock, CreditCard, LifeBuoy } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SupportTicketsStatsProps = {
  total: number;
  open: number;
  resolved: number;
  paymentIssues: number;
};

export function SupportTicketsStats({
  total,
  open,
  resolved,
  paymentIssues,
}: SupportTicketsStatsProps) {
  const statCards = [
    {
      label: "Total Tickets",
      value: total,
      icon: LifeBuoy,
      iconClass: "bg-primary/10 text-primary",
    },
    {
      label: "Open",
      value: open,
      icon: Clock,
      iconClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      label: "Resolved",
      value: resolved,
      icon: CheckCircle2,
      iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Open Payment Issues",
      value: paymentIssues,
      icon: CreditCard,
      iconClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="py-4">
            <CardContent className="flex items-center justify-between gap-3 px-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold tabular-nums">{stat.value}</p>
              </div>
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-lg",
                  stat.iconClass,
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
