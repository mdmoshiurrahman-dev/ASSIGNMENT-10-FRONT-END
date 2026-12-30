import Link from "next/link";

import { Button } from "@/components/ui/button";

import { buildSupportTicketsHref } from "./support-tickets-utils";

type SupportTicketsPaginationProps = {
  currentPage: number;
  totalPages: number;
  status: string;
  sort: string;
};

export function SupportTicketsPagination({
  currentPage,
  totalPages,
  status,
  sort,
}: SupportTicketsPaginationProps) {
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <div className="flex items-center justify-end gap-2 border-t border-border/70 px-4 py-3">
      {hasPrevious ? (
        <Button
          nativeButton={false}
          render={
            <Link
              href={buildSupportTicketsHref({
                status,
                sort,
                page: currentPage - 1,
              })}
              scroll={false}
            />
          }
          variant="outline"
          size="sm"
          className="h-8"
        >
          Previous
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled
          className="h-8"
        >
          Previous
        </Button>
      )}

      {hasNext ? (
        <Button
          nativeButton={false}
          render={
            <Link
              href={buildSupportTicketsHref({
                status,
                sort,
                page: currentPage + 1,
              })}
              scroll={false}
            />
          }
          variant="outline"
          size="sm"
          className="h-8"
        >
          Next
        </Button>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled
          className="h-8"
        >
          Next
        </Button>
      )}
    </div>
  );
}
