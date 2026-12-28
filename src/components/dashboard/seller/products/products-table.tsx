import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { ProductTableRow } from "./product-table-row";
import { SELLER_PRODUCTS_TABLE_COLUMNS } from "./product-utils";
import type { SellerProduct } from "./types";

type ProductsTableProps = {
  products: SellerProduct[];
};

export function ProductsTable({ products }: ProductsTableProps) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <Table className="min-w-[860px]" aria-label="My products">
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
          {products.map((product) => (
            <ProductTableRow key={product._id} product={product} />
          ))}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>
    </Card>
  );
}
