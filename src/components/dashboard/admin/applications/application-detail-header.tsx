import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";

import { ApplicationStatusBadge } from "./application-status-badge";
import { getInitials } from "./application-utils";
import type { AdminSellerApplicationDetail } from "./types";

type ApplicationDetailHeaderProps = {
  application: AdminSellerApplicationDetail;
  className?: string;
};

export function ApplicationDetailHeader({
  application,
  className,
}: ApplicationDetailHeaderProps) {
  const applicant = application.user;
  const applicantName = applicant?.name?.trim();
  const applicantEmail = applicant?.email?.trim();

  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-14 shrink-0">
            {applicant?.image ? (
              <AvatarImage src={applicant.image} alt={applicantName || "Applicant"} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-base font-semibold text-primary">
              {getInitials(applicantName || application.storeName)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold tracking-tight">
              {application.storeName}
            </h1>
            <p className="truncate text-sm text-muted-foreground">
              {applicant
                ? [applicantName, applicantEmail].filter(Boolean).join(" · ")
                : "Applicant account unavailable"}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Submitted {formatDateTime(application.createdAt)}
            </p>
          </div>
        </div>

        <ApplicationStatusBadge
          status={application.status}
          className="shrink-0"
        />
      </CardContent>
    </Card>
  );
}
