import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { ORDER_TABLE_COLUMNS } from "./order-utils";
import { OrderTableRow } from "./order-table-row";
import type { AdminOrder } from "./types";

type OrdersTableProps = {
  orders: AdminOrder[];
};

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <Card className="w-full min-w-0 max-w-full gap-0 overflow-hidden py-0">
      <Table className="w-full min-w-[940px]" aria-label="Orders">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {ORDER_TABLE_COLUMNS.map((column) => (
              <TableHead
                key={column.label}
                className={cn(
                  "h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase",
                  column.className,
                )}
              >
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.map((order) => (
            <OrderTableRow key={order._id} order={order} />
          ))}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>
    </Card>
  );
}
