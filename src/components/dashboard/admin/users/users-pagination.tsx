"use client";

import { usePathname, useSearchParams } from "next/navigation";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type PaginationRangeItem = number | "ellipsis";

type UsersPaginationProps = {
  currentPage?: number;
  totalPages?: number;
};

function getPaginationRange(
  currentPage: number,
  totalPages: number,
): PaginationRangeItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
}

export function UsersPagination({
  currentPage = 1,
  totalPages = 1,
}: UsersPaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) {
    return null;
  }

  const activePage = Math.min(Math.max(currentPage, 1), totalPages);
  const pageRange = getPaginationRange(activePage, totalPages);
  const isPreviousDisabled = activePage <= 1;
  const isNextDisabled = activePage >= totalPages;

  function createPageHref(page: number): string {
    const params = new URLSearchParams(searchParams.toString());

    if (page <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }
  
  return (
    <Pagination aria-label="Users pagination">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={
              isPreviousDisabled
                ? undefined
                : createPageHref(activePage - 1)
            }
            aria-disabled={isPreviousDisabled}
            tabIndex={isPreviousDisabled ? -1 : undefined}
            className={
              isPreviousDisabled ? "pointer-events-none opacity-50" : undefined
            }
          />
        </PaginationItem>

        {pageRange.map((item, index) =>
          item === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <PaginationLink
                href={createPageHref(item)}
                isActive={item === activePage}
                aria-label={`Go to page ${item}`}
              >
                {item}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            href={isNextDisabled ? undefined : createPageHref(activePage + 1)}
            aria-disabled={isNextDisabled}
            tabIndex={isNextDisabled ? -1 : undefined}
            className={
              isNextDisabled ? "pointer-events-none opacity-50" : undefined
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
