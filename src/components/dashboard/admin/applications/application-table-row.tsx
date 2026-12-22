import Link from "next/link";
import { Eye } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";

import { ApplicationStatusBadge } from "./application-status-badge";
import { getInitials } from "./application-utils";
import type { AdminSellerApplicationListItem } from "./types";
import ReviewButton from "./ReviewButton";

type ApplicationTableRowProps = {
  application: AdminSellerApplicationListItem;
};

export function ApplicationTableRow({ application }: ApplicationTableRowProps) {
  const applicantName = application.user?.name || "Applicant unavailable";
  const applicantEmail = application.user?.email || "Account details not found";
  const monogramSource = application.user?.name || application.storeName;

  return (
    <TableRow>
      <TableCell className="px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
            aria-hidden="true"
          >
            {getInitials(monogramSource)}
          </div>

          <div className="min-w-0 max-w-[260px] sm:max-w-[320px]">
            <p className="truncate font-medium text-foreground">
              {applicantName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {applicantEmail}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <p className="max-w-[220px] truncate text-sm text-foreground">
          {application.storeName}
        </p>
      </TableCell>

      <TableCell className="px-4 py-3">
        <ApplicationStatusBadge status={application.status} />
      </TableCell>

      <TableCell className="px-4 py-3">
        <span className="text-sm text-muted-foreground">
          {formatDateTime(application.createdAt)}
        </span>
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <ReviewButton id={application._id} storeName={application.storeName} />
      </TableCell>
    </TableRow>
  );
}
