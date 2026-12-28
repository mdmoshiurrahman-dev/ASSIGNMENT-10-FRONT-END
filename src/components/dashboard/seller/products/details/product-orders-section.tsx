import Link from "next/link";
import { ArrowRight, ReceiptText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { formatPrice, formatShortDate } from "../product-utils";
import { OrderStatusBadge } from "./order-status-badge";
import { OrdersPagination } from "./orders-pagination";
import { OrdersStatusFilter } from "./orders-status-filter";
import { SELLER_ORDER_FILTER_OPTIONS } from "./product-detail-utils";
import type {
  SellerOrder,
  SellerOrderFilterStatus,
  SellerOrdersMeta,
} from "./types";

type ProductOrdersSectionProps = {
  orders: SellerOrder[];
  meta: SellerOrdersMeta;
  status: SellerOrderFilterStatus;
  error?: string | null;
};

export function ProductOrdersSection({
  orders,
  meta,
  status,
  error,
}: ProductOrdersSectionProps) {
  const statusLabel =
    SELLER_ORDER_FILTER_OPTIONS.find((option) => option.value === status)
      ?.label ?? "All orders";

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex flex-col gap-3 border-b border-border/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold tracking-tight">Orders</h2>
          <p className="text-sm text-muted-foreground">
            Paid, pending, and failed orders for this product.
          </p>
        </div>

        <OrdersStatusFilter />
      </div>

      {error ? (
        <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <ReceiptText className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold">Could not load orders</h3>
            <p className="max-w-sm text-sm text-muted-foreground">{error}</p>
          </div>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ReceiptText className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold">
              {status === "all" ? "No orders yet" : `No ${statusLabel.toLowerCase()} orders`}
            </h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              {status === "all"
                ? "Orders for this product will appear here once buyers start purchasing."
                : `There are no ${statusLabel.toLowerCase()} orders for this product.`}
            </p>
          </div>
        </div>
      ) : (
        <>
          <Table className="min-w-[760px]" aria-label="Product orders">
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-10 px-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Order ID
                </TableHead>
                <TableHead className="h-10 px-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Buyer
                </TableHead>
                <TableHead className="h-10 px-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Date
                </TableHead>
                <TableHead className="h-10 px-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Payment Status
                </TableHead>
                <TableHead className="h-10 px-4 text-right text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Amount
                </TableHead>
                <TableHead className="h-10 px-4 text-right text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell className="px-4 py-3">
                    <span
                      className="font-mono text-xs text-foreground/80"
                      title={order._id}
                    >
                      #{order._id.slice(-8)}
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {order.buyer.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {order.buyer.email}
                      </p>
                    </div>
                  </TableCell>

                  <TableCell className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">
                      {formatShortDate(order.createdAt)}
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3">
                    <OrderStatusBadge status={order.paymentStatus} />
                  </TableCell>

                  <TableCell className="px-4 py-3 text-right">
                    <span className="text-sm font-medium tabular-nums">
                      {formatPrice(order.finalAmount)}
                    </span>
                  </TableCell>

                  <TableCell className="px-4 py-3 text-right">
                    {order.paymentStatus === "Paid" ? (
                      <Button
                        variant="outline"
                        size="sm"
                        nativeButton={false}
                        render={
                          <Link
                            href={`/dashboard/seller/sales/${encodeURIComponent(order._id)}`}
                            aria-label={`View sale details for order ${order._id}`}
                          />
                        }
                      >
                        View
                        <ArrowRight
                          data-icon="inline-end"
                          aria-hidden="true"
                        />
                      </Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
            Swipe to see all columns
          </p>

          <div className="border-t border-border/70 p-4">
            <OrdersPagination
              currentPage={meta.currentPage}
              totalPages={meta.totalPages}
              totalCount={meta.totalCount}
              pageSize={meta.pageSize}
            />
          </div>
        </>
      )}
    </Card>
  );
}
