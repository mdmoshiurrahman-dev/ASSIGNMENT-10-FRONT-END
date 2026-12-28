import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import { SELLER_SALES_BASE_PATH } from "../seller-sales";
import { formatSaleDateTime } from "./sale-detail-utils";

type SaleDetailHeaderProps = {
  orderId: string;
  paidAt: string;
};

export function SaleDetailHeader({ orderId, paidAt }: SaleDetailHeaderProps) {
  return (
    <div className="flex flex-col gap-3">
      <Button
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={<Link href={SELLER_SALES_BASE_PATH} />}
        className="w-fit"
      >
        <ArrowLeft data-icon="inline-start" aria-hidden="true" />
        Back to Sales
      </Button>

      <header className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight">Sale Details</h1>
          <span className="inline-flex h-6 items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300">
            Paid
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Order{" "}
          <span className="font-mono text-xs font-medium text-foreground">
            {orderId}
          </span>{" "}
          · Paid on {formatSaleDateTime(paidAt)}
        </p>
      </header>
    </div>
  );
}
