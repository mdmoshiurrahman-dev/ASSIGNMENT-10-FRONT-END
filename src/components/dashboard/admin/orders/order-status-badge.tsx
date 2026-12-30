import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import type { OrderPaymentStatus } from "./types";

const statusStyles: Record<
  OrderPaymentStatus,
  { badge: string; dot: string }
> = {
  Paid: {
    badge:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Pending: {
    badge:
      "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]",
    dot: "bg-[#D97706] dark:bg-[#FBBF24]",
  },
  Failed: {
    badge: "border-destructive/20 bg-destructive/10 text-destructive",
    dot: "bg-destructive",
  },
  Cancelled: {
    badge: "border-border bg-muted text-muted-foreground",
    dot: "bg-muted-foreground/60",
  },
};

type OrderStatusBadgeProps = {
  status: OrderPaymentStatus;
  className?: string;
};

export function OrderStatusBadge({
  status,
  className,
}: OrderStatusBadgeProps) {
  const styles = statusStyles[status];

  return (
    <Badge
      variant="outline"
      className={cn(
        "h-6 gap-1.5 rounded-full px-2.5 text-xs font-medium",
        styles.badge,
        className,
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", styles.dot)}
        aria-hidden="true"
      />
      {status}
    </Badge>
  );
}
