import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { buildPurchasesHref } from "./purchase-utils";
import type { MyPurchasesMeta, PurchaseSort } from "./types";

type MyPurchasesPaginationProps = {
  meta: MyPurchasesMeta;
  q: string;
  sort: PurchaseSort;
  basePath: string;
};

export function MyPurchasesPagination({
  meta,
  q,
  sort,
  basePath,
}: MyPurchasesPaginationProps) {
  const { totalCount, currentPage, totalPages, pageSize } = meta;

  if (totalCount <= 0 || pageSize <= 0) {
    return null;
  }

  const activePage = Math.min(
    Math.max(currentPage, 1),
    Math.max(totalPages, 1),
  );
  const startItem = (activePage - 1) * pageSize + 1;
  const endItem = Math.min(activePage * pageSize, totalCount);
  const isPreviousDisabled = activePage <= 1;
  const isNextDisabled = activePage >= totalPages;

  const previousHref = buildPurchasesHref(basePath, {
    q,
    sort,
    page: activePage - 1,
  });
  const nextHref = buildPurchasesHref(basePath, {
    q,
    sort,
    page: activePage + 1,
  });

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Showing {startItem}–{endItem} of {totalCount}{" "}
        {totalCount === 1 ? "purchase" : "purchases"}
      </p>

      <nav aria-label="Purchases pagination">
        <div className="flex items-center justify-center gap-2 sm:justify-end">
          {isPreviousDisabled ? (
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft data-icon="inline-start" aria-hidden="true" />
              Previous
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={previousHref} />}
            >
              <ChevronLeft data-icon="inline-start" aria-hidden="true" />
              Previous
            </Button>
          )}

          {isNextDisabled ? (
            <Button variant="outline" size="sm" disabled>
              Next
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href={nextHref} />}
            >
              Next
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
        </div>
      </nav>
    </div>
  );
}
