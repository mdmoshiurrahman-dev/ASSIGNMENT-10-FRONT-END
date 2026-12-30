import { CreditCard, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";

import { formatCurrency } from "../order-utils";
import { OrderDetailCardHeader } from "./order-detail-card-header";
import { OrderDetailRow } from "./order-detail-row";
import type {
  AdminOrderDetail,
  PaymentRecordStatus,
  PaymentRiskLevel,
} from "./types";

type OrderDetailPaymentCardProps = {
  payment: AdminOrderDetail["payment"];
  className?: string;
};

const PAYMENT_STATUS_STYLES: Record<
  PaymentRecordStatus,
  { badge: string; dot: string }
> = {
  Validated: {
    badge:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Initiated: {
    badge:
      "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    dot: "bg-amber-500",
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

const RISK_LEVEL_STYLES: Record<PaymentRiskLevel, string> = {
  Low: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Medium:
    "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  High: "border-destructive/20 bg-destructive/10 text-destructive",
};

export function OrderDetailPaymentCard({
  payment,
  className,
}: OrderDetailPaymentCardProps) {
  const statusStyles = payment
    ? PAYMENT_STATUS_STYLES[payment.status]
    : null;

  return (
    <Card className={cn(className)}>
      <OrderDetailCardHeader
        icon={CreditCard}
        title="Payment & Transaction"
        description="Sanitized gateway record for audit and reconciliation."
      />

      <CardContent className="flex flex-col gap-4">
        {payment ? (
          <>
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <CreditCard className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-foreground">
                    {payment.gateway}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Gateway transaction record
                  </p>
                </div>
              </div>

              <Badge
                variant="outline"
                className={cn(
                  "h-6 gap-1.5 rounded-full px-2.5 text-xs font-medium",
                  statusStyles?.badge,
                )}
              >
                <span
                  className={cn("size-1.5 rounded-full", statusStyles?.dot)}
                  aria-hidden="true"
                />
                {payment.status}
              </Badge>
            </div>

            <dl className="divide-y divide-border/70">
              <OrderDetailRow label="Transaction ID" mono>
                {payment.tranId}
              </OrderDetailRow>
              <OrderDetailRow label="Amount">
                {formatCurrency(payment.amount)} {payment.currency}
              </OrderDetailRow>
              <OrderDetailRow label="Validated at">
                {payment.validatedAt ? (
                  formatDateTime(payment.validatedAt)
                ) : (
                  <span className="font-normal text-muted-foreground">
                    Not validated
                  </span>
                )}
              </OrderDetailRow>
              <OrderDetailRow label="Bank transaction ID" mono>
                {payment.bankTranId ?? (
                  <span className="font-sans font-normal text-muted-foreground">
                    Not provided
                  </span>
                )}
              </OrderDetailRow>
              <OrderDetailRow label="Card brand">
                {payment.cardBrand ?? (
                  <span className="font-normal text-muted-foreground">
                    Not provided
                  </span>
                )}
              </OrderDetailRow>
              <OrderDetailRow label="Card type">
                {payment.cardType ?? (
                  <span className="font-normal text-muted-foreground">
                    Not provided
                  </span>
                )}
              </OrderDetailRow>
              <OrderDetailRow label="Store amount">
                {payment.storeAmount !== null ? (
                  formatCurrency(payment.storeAmount)
                ) : (
                  <span className="font-normal text-muted-foreground">
                    Not provided
                  </span>
                )}
              </OrderDetailRow>
              <OrderDetailRow label="Risk level">
                {payment.riskLevel ? (
                  <Badge
                    variant="outline"
                    className={cn(
                      "h-5 rounded-full px-2 text-[11px] font-medium",
                      RISK_LEVEL_STYLES[payment.riskLevel],
                    )}
                  >
                    {payment.riskLevel}
                  </Badge>
                ) : (
                  <span className="font-normal text-muted-foreground">
                    Not provided
                  </span>
                )}
              </OrderDetailRow>
            </dl>

            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/20 px-3 py-2.5">
              <ShieldCheck
                className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-muted-foreground">
                Only non-sensitive gateway metadata is shown. Card numbers,
                tokens, and credentials are never exposed.
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border px-6 py-10 text-center">
            <span
              className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground"
              aria-hidden="true"
            >
              <CreditCard className="size-5" />
            </span>
            <p className="text-sm font-medium text-foreground">
              No payment record
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              This order does not have a gateway transaction record yet.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
