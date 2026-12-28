import { CreditCard } from "lucide-react";

import { SaleDetailRow } from "./sale-detail-row";
import { formatSaleDateTime } from "./sale-detail-utils";
import type { SellerSaleDetail } from "./types";

type SaleDetailOrderPaymentCardProps = {
  orderId: string;
  paidAt: string;
  payment: SellerSaleDetail["payment"];
};

export function SaleDetailOrderPaymentCard({
  orderId,
  paidAt,
  payment,
}: SaleDetailOrderPaymentCardProps) {
  return (
    <section
      aria-labelledby="sale-payment-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <CreditCard className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="sale-payment-heading"
          className="text-base font-semibold tracking-tight sm:text-lg"
        >
          Order &amp; Payment
        </h2>
      </div>

      <dl className="mt-4 divide-y divide-border/70">
        <SaleDetailRow label="Order ID" mono>
          {orderId}
        </SaleDetailRow>
        <SaleDetailRow label="Paid on">
          {formatSaleDateTime(paidAt)}
        </SaleDetailRow>
        <SaleDetailRow label="Gateway">{payment.gateway}</SaleDetailRow>
        <SaleDetailRow label="Transaction ID" mono>
          {payment.tranId}
        </SaleDetailRow>
        <SaleDetailRow label="Validated on">
          {formatSaleDateTime(payment.validatedAt)}
        </SaleDetailRow>
        {payment.bankTranId ? (
          <SaleDetailRow label="Bank transaction ID" mono>
            {payment.bankTranId}
          </SaleDetailRow>
        ) : null}
        {payment.cardType ? (
          <SaleDetailRow label="Card type">{payment.cardType}</SaleDetailRow>
        ) : null}
        {payment.cardBrand ? (
          <SaleDetailRow label="Card brand">
            {payment.cardBrand}
          </SaleDetailRow>
        ) : null}
      </dl>
    </section>
  );
}
