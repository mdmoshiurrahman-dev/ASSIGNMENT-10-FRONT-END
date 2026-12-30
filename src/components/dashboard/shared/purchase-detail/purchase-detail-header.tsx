import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { formatDateTime } from "./purchase-detail-utils";
import type { PurchasePaymentStatus } from "./types";

const STATUS_BADGE_STYLES: Record<PurchasePaymentStatus, string> = {
  Paid: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300",
  Pending:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-300",
  Failed:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300",
  Cancelled: "border-border bg-muted text-muted-foreground",
};

type PurchaseDetailHeaderProps = {
  status: PurchasePaymentStatus;
  paidAt: string | null;
  backHref?: string;
};

export function PurchaseDetailHeader({
  status,
  paidAt,
  backHref = "/dashboard/buyer/purchases",
}: PurchaseDetailHeaderProps) {
  const paidText = paidAt
    ? `Paid on ${formatDateTime(paidAt)}`
    : "Payment is not complete.";

  return (
    <div className="flex flex-col gap-3">
      <Button
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={<Link href={backHref} />}
        className="w-fit"
      >
        <ArrowLeft data-icon="inline-start" aria-hidden="true" />
        Back to My Purchases
      </Button>

      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight">
            Purchase Details
          </h1>
          <span
            className={cn(
              "inline-flex h-6 items-center rounded-full border px-2.5 text-xs font-medium",
              STATUS_BADGE_STYLES[status],
            )}
          >
            {status}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{paidText}</p>
      </header>
    </div>
  );
}
