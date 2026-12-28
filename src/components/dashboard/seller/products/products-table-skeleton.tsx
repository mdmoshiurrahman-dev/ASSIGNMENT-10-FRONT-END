import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { SELLER_PRODUCTS_TABLE_COLUMNS } from "./product-utils";

const SKELETON_ROW_COUNT = 6;

export function ProductsTableSkeleton() {
  return (
    <Card
      className="gap-0 overflow-hidden py-0"
      role="status"
      aria-label="Loading products"
    >
      <Table className="min-w-[860px]">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {SELLER_PRODUCTS_TABLE_COLUMNS.map((column) => (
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
          {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
            <TableRow key={index} className="hover:bg-transparent">
              <TableCell className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-12 w-16 shrink-0 rounded-lg" />
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-3.5 w-44" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              </TableCell>

              <TableCell className="px-4 py-3">
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </TableCell>

              <TableCell className="px-4 py-3">
                <Skeleton className="h-6 w-20 rounded-full" />
              </TableCell>

              <TableCell className="px-4 py-3">
                <Skeleton className="h-3.5 w-10" />
              </TableCell>

              <TableCell className="px-4 py-3">
                <Skeleton className="h-3.5 w-24" />
              </TableCell>

              <TableCell className="px-4 py-3">
                <div className="flex justify-end">
                  <Skeleton className="size-7 rounded-lg" />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>
    </Card>
  );
}
