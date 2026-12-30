import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format-date";

import { StoreUpdateReviewActionButton } from "./store-update-review-action-button";
import {
  formatSubmittedDate,
  getInitials,
} from "./store-update-review-utils";
import type { StoreUpdateReviewRequest } from "./types";

type StoreUpdateReviewTableRowProps = {
  request: StoreUpdateReviewRequest;
};

export function StoreUpdateReviewTableRow({
  request,
}: StoreUpdateReviewTableRowProps) {
  const submitted = formatSubmittedDate(request.createdAt);

  return (
    <TableRow>
      <TableCell className="px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="size-10 rounded-lg after:rounded-lg">
            {request.seller.image ? (
              <AvatarImage
                src={request.seller.image}
                alt={request.seller.name}
                className="rounded-lg"
              />
            ) : null}
            <AvatarFallback className="rounded-lg bg-primary/10 text-xs font-semibold text-primary">
              {getInitials(request.seller.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 max-w-[260px]">
            <p className="truncate text-sm font-medium text-foreground">
              {request.seller.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {request.seller.email}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div className="min-w-0 max-w-[240px]">
          <p
            className="truncate text-sm font-medium text-foreground"
            title={request.storeName}
          >
            {request.storeName}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {request.contactEmail}
          </p>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <div
          className="flex flex-col"
          title={formatDateTime(request.createdAt)}
        >
          <span className="text-sm text-foreground">{submitted.date}</span>
          {submitted.time ? (
            <span className="text-xs text-muted-foreground">
              {submitted.time}
            </span>
          ) : null}
        </div>
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <div className="flex justify-end">
          <StoreUpdateReviewActionButton
            requestId={request._id}
            storeName={request.storeName}
            status={request.status}
          />
        </div>
      </TableCell>
    </TableRow>
  );
}
