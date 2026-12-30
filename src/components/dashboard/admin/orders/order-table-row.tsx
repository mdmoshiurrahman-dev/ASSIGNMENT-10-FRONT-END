import { ChevronRight, Package } from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format-date";

import { CopyOrderId } from "./copy-order-id";
import { OrderStatusBadge } from "./order-status-badge";
import {
  formatCurrency,
  formatOrderDate,
  getInitials,
} from "./order-utils";
import type { AdminOrder } from "./types";

type OrderTableRowProps = {
  order: AdminOrder;
};

export function OrderTableRow({ order }: OrderTableRowProps) {
  const orderHref = `/dashboard/admin/orders/${order._id}`;

  return (
    <TableRow>
      <TableCell className="px-4 py-3">
        <div className="flex items-center gap-1">
          <Link
            href={orderHref}
            title={order._id}
            className="font-mono text-xs font-medium text-foreground transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
          >
            #{order._id.slice(-8)}...
          </Link>
          <CopyOrderId orderId={order._id} />
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
              {getInitials(order.buyer.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 max-w-[220px]">
            <p className="truncate text-sm font-medium text-foreground">
              {order.buyer.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {order.buyer.email}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 via-primary/10 to-accent text-primary ring-1 ring-primary/10"
            aria-hidden="true"
          >
            <Package className="size-4" />
          </span>

          <div className="min-w-0 max-w-[230px]">
            <p
              className="truncate text-sm font-medium text-foreground"
              title={order.product.title}
            >
              {order.product.title}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {order.product.category} · {order.seller.name}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <span className="text-sm font-semibold tabular-nums">
          {formatCurrency(order.finalAmount)}
        </span>
      </TableCell>

      <TableCell className="px-4 py-3">
        <OrderStatusBadge status={order.paymentStatus} />
      </TableCell>

      <TableCell className="px-4 py-3">
        <span
          className="text-sm text-muted-foreground"
          title={formatDateTime(order.createdAt)}
        >
          {formatOrderDate(order.createdAt)}
        </span>
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <div className="flex justify-end">
          <Button
            nativeButton={false}
            render={<Link href={orderHref} />}
            variant="outline"
            size="sm"
            aria-label={`View order ${order._id}`}
            className="cursor-pointer rounded-full px-3 text-xs"
          >
            View
            <ChevronRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
