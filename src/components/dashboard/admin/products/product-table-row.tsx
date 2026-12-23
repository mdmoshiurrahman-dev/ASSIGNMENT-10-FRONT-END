import Link from "next/link";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format-date";

import { ProductRowActions } from "./product-row-actions";
import { ProductStatusBadge } from "./product-status-badge";
import type { AdminProduct } from "./types";

type ProductTableRowProps = {
  product: AdminProduct;
};

export function ProductTableRow({ product }: ProductTableRowProps) {
  const productHref = `/dashboard/admin/products/${product._id}`;


  return (
    <TableRow>
      <TableCell className="px-4 py-3">
        <div className="min-w-0 max-w-[250px]">
          <Link
            href={productHref}
            title={product.title}
            className="block truncate font-medium text-foreground transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
          >
            {product.title}
          </Link>
          {product.status === "pending" ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Submitted {formatDateTime(product.createdAt)}
            </p>
          ) : null}
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div className="min-w-0 max-w-[210px]">
          <p className="truncate text-sm font-medium text-foreground">
            {product.seller.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {product.seller.email}
          </p>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <span
          className="block max-w-[170px] truncate text-sm text-muted-foreground"
          title={product.category}
        >
          {product.category}
        </span>
      </TableCell>

      <TableCell className="px-4 py-3">
        <ProductStatusBadge status={product.status} />
      </TableCell>

      <TableCell
        className="px-4 py-3 text-right"
      >
        <div className="flex justify-end">
          <ProductRowActions product={product} />
        </div>
      </TableCell>
    </TableRow>
  );
}
