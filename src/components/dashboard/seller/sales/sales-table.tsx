import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
import { cn } from "@/lib/utils";

import {
  formatSaleAmount,
  formatSaleDate,
  SALE_TABLE_COLUMNS,
} from "./sales-utils";
import type { SellerSale } from "./types";

type SalesTableProps = {
  sales: SellerSale[];
  basePath: string;
};

export function SalesTable({ sales, basePath }: SalesTableProps) {
  return (
    <Card className="gap-0 overflow-hidden py-0 [contain:inline-size]">
      <Table className="min-w-[720px]">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {SALE_TABLE_COLUMNS.map((column) => (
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
          {sales.map((sale) => (
            <TableRow key={sale._id}>
              <TableCell
                className="px-4 py-3 font-mono text-xs text-muted-foreground"
                title={sale._id}
              >
                {sale._id}
              </TableCell>
              <TableCell className="px-4 py-3 text-muted-foreground">
                {formatSaleDate(sale.paidAt)}
              </TableCell>
              <TableCell className="px-4 py-3 tabular-nums">
                {sale.quantity}
              </TableCell>
              <TableCell className="px-4 py-3 text-right font-medium tabular-nums">
                {formatSaleAmount(sale.netEarnings)}
              </TableCell>
              <TableCell className="px-4 py-3 text-right">
                <Button
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  render={
                    <Link
                      href={`${basePath}/${encodeURIComponent(sale._id)}`}
                      aria-label={`View details for order ${sale._id}`}
                    />
                  }
                >
                  View Details
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe sideways to see all columns
      </p>
    </Card>
  );
}
