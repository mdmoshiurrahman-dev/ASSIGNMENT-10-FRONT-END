import {
  CalendarDays,
  CircleCheck,
  Lock,
  ReceiptText,
  RefreshCw,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";

import { CopyOrderId } from "../copy-order-id";
import { formatCurrency } from "../order-utils";
import { OrderStatusBadge } from "../order-status-badge";
import { getOrderPaymentSummary } from "./order-detail-utils";
import type { AdminOrderDetail } from "./types";

type OrderDetailHeaderProps = {
  order: AdminOrderDetail;
  className?: string;
};

function getOrderReference(orderId: string): string {
  const trimmedId = orderId.trim();

  if (!trimmedId) {
    return "Order";
  }

  return trimmedId.length > 8 ? trimmedId.slice(-8) : trimmedId;
}

export function OrderDetailHeader({
  order,
  className,
}: OrderDetailHeaderProps) {
  const orderReference = getOrderReference(order.orderId);

  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute -top-24 -right-20 size-56 rounded-full bg-primary/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <CardContent className="relative flex flex-col gap-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              <ReceiptText className="size-3.5" aria-hidden="true" />
              Order Details
            </div>
              <OrderStatusBadge status={order.paymentStatus} />
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
              <span>Order ID</span>
              <code
                className="max-w-full rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs break-all text-foreground"
                title={order.orderId}
              >
                {order.orderId}
              </code>
              <CopyOrderId orderId={order.orderId} />
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2 sm:items-start lg:items-end">
            <Badge
              variant="outline"
              className="h-6 gap-1.5 rounded-full border-border bg-muted/40 px-2.5 text-xs font-medium text-muted-foreground"
            >
              <Lock className="size-3" aria-hidden="true" />
              Read-only record
            </Badge>

            <div className="lg:text-right">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Final amount
              </p>
              <p className="mt-0.5 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
                {formatCurrency(order.pricing.finalAmount)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {getOrderPaymentSummary(order)}
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Placed</span>
            <span className="font-medium text-foreground">
              {formatDateTime(order.createdAt)}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <CircleCheck className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Paid</span>
            <span className="font-medium text-foreground">
              {order.paidAt ? formatDateTime(order.paidAt) : "Not paid"}
            </span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
