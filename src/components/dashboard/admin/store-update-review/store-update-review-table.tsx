import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { StoreUpdateReviewTableRow } from "./store-update-review-table-row";
import { STORE_UPDATE_REVIEW_TABLE_COLUMNS } from "./store-update-review-utils";
import type { StoreUpdateReviewRequest } from "./types";

type StoreUpdateReviewTableProps = {
  requests: StoreUpdateReviewRequest[];
};

export function StoreUpdateReviewTable({
  requests,
}: StoreUpdateReviewTableProps) {
  return (
    <Card className="w-full min-w-0 max-w-full gap-0 overflow-hidden py-0">
      <Table className="w-full min-w-[760px]" aria-label="Store update requests">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {STORE_UPDATE_REVIEW_TABLE_COLUMNS.map((column) => (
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
          {requests.map((request) => (
            <StoreUpdateReviewTableRow
              key={request._id}
              request={request}
            />
          ))}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>
    </Card>
  );
}
