import { CreditCard } from "lucide-react";

import { DetailRow } from "./detail-row";
import { formatAmount, formatDateTime } from "./purchase-detail-utils";
import type { PurchaseDetailData } from "./types";

type TransactionDetailsProps = {
  payment: PurchaseDetailData["payment"];
};

export function TransactionDetails({ payment }: TransactionDetailsProps) {
  return (
    <section
      aria-labelledby="transaction-details-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <CreditCard className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="transaction-details-heading"
          className="text-base font-semibold tracking-tight sm:text-lg"
        >
          Transaction Details
        </h2>
      </div>

      <dl className="mt-4 divide-y divide-border/70">
        <DetailRow label="Transaction ID" mono>
          {payment.tranId}
        </DetailRow>
        <DetailRow label="Gateway">{payment.gateway}</DetailRow>
        <DetailRow label="Amount">
          {`${formatAmount(payment.amount)} ${payment.currency}`}
        </DetailRow>
        <DetailRow label="Payment status">{payment.status}</DetailRow>
        <DetailRow label="Validated on">
          {formatDateTime(payment.validatedAt)}
        </DetailRow>
        {payment.bankTranId ? (
          <DetailRow label="Bank transaction ID" mono>
            {payment.bankTranId}
          </DetailRow>
        ) : null}
        {payment.cardType ? (
          <DetailRow label="Card type">{payment.cardType}</DetailRow>
        ) : null}
        {payment.cardBrand ? (
          <DetailRow label="Card brand">{payment.cardBrand}</DetailRow>
        ) : null}
      </dl>
    </section>
  );
}
