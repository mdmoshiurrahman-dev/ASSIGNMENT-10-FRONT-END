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
import { PRODUCT_TABLE_COLUMNS } from "./product-utils";
import type { AdminProduct } from "./types";

type ProductsTableProps = {
  products: AdminProduct[];
};

export function ProductsTable({ products }: ProductsTableProps) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <Table className="min-w-[820px]" aria-label="Products">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {PRODUCT_TABLE_COLUMNS.map((column) => (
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
    </Card>
  );
}
