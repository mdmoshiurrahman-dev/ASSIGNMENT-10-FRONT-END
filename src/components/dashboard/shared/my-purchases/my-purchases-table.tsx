import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";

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
  formatPurchaseAmount,
  formatPurchaseDate,
  PURCHASE_TABLE_COLUMNS,
} from "./purchase-utils";
import type { PurchaseItem } from "./types";

type MyPurchasesTableProps = {
  purchases: PurchaseItem[];
  basePath: string;
};

export function MyPurchasesTable({
  purchases,
  basePath,
}: MyPurchasesTableProps) {
  return (
    <Card className="gap-0 overflow-hidden py-0 [contain:inline-size]">
      <Table className="min-w-[960px]">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {PURCHASE_TABLE_COLUMNS.map((column) => (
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
          {purchases.length === 0 ? (
            <TableRow>
              <TableCell colSpan={PURCHASE_TABLE_COLUMNS.length} className="py-12">
                <div className="flex flex-col items-center gap-3 text-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <SearchX className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="text-base font-semibold">No purchases found</p>
                    <p className="text-sm text-muted-foreground">
                      Your purchases will appear here once you buy a product.
                    </p>
                  </div>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            purchases.map((purchase) => (
              <TableRow key={purchase._id}>
                <TableCell
                  className="max-w-[280px] px-4 py-3 font-medium"
                  title={purchase.productTitle}
                >
                  <span className="block max-w-[260px] truncate">
                    {purchase.productTitle}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-3 text-muted-foreground">
                  {purchase.category}
                </TableCell>
                <TableCell
                  className="px-4 py-3 font-mono text-xs text-muted-foreground"
                  title={purchase._id}
                >
                  {purchase._id}
                </TableCell>
                <TableCell className="px-4 py-3">
                  {purchase.sellerName}
                </TableCell>
                <TableCell className="px-4 py-3 text-muted-foreground">
                  {formatPurchaseDate(purchase.paidAt)}
                </TableCell>
                <TableCell className="px-4 py-3 text-right font-medium tabular-nums">
                  {formatPurchaseAmount(purchase.finalAmount)}
                </TableCell>
                <TableCell className="px-4 py-3 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={
                      <Link
                        href={`${basePath}/${encodeURIComponent(purchase._id)}`}
                        aria-label={`View details for ${purchase.productTitle}, order ${purchase._id}`}
                      />
                    }
                  >
                    View Details
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe sideways to see all columns
      </p>
    </Card>
  );
}
