import { TriangleAlert } from "lucide-react";

import { CopyableUserId } from "@/components/dashboard/admin/users/copyable-user-id";
import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";

import {
  formatApplicationStatus,
  getInitials,
} from "./application-utils";
import type {
  AdminSellerApplicationDetail,
  ApplicantAccountStatus,
} from "./types";

const applicantStatusStyles: Record<ApplicantAccountStatus, string> = {
  active:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  blocked:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type ApplicationApplicantCardProps = {
  application: AdminSellerApplicationDetail;
  className?: string;
};

export function ApplicationApplicantCard({
  application,
  className,
}: ApplicationApplicantCardProps) {
  const applicant = application.user;
  const applicantName = applicant?.name?.trim() || "Applicant unavailable";
  const applicantEmail = applicant?.email?.trim() || "Account details not found";

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Applicant Account</CardTitle>
        <CardDescription>
          Account information for the applicant.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <Avatar className="size-12 shrink-0">
            {applicant?.image ? (
              <AvatarImage src={applicant.image} alt={applicantName} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
              {getInitials(applicant?.name || application.storeName)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-foreground">
              {applicantName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {applicantEmail}
            </p>
          </div>

          {applicant ? (
            <Badge
              variant="outline"
              className={cn(
                "h-6 shrink-0 gap-1.5 px-2.5 text-xs font-medium",
                applicantStatusStyles[applicant.status],
              )}
            >
              <span
                className="size-1.5 rounded-full bg-current"
                aria-hidden="true"
              />
              {formatApplicationStatus(applicant.status)}
            </Badge>
          ) : null}
        </div>

        {applicant?.status === "blocked" ? (
          <p
            className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            role="alert"
          >
            <TriangleAlert
              className="mt-0.5 size-3.5 shrink-0"
              aria-hidden="true"
            />
            This applicant is blocked and cannot be approved as a Seller.
          </p>
        ) : null}

        {!applicant ? (
          <p
            className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            role="alert"
          >
            <TriangleAlert
              className="mt-0.5 size-3.5 shrink-0"
              aria-hidden="true"
            />
            Applicant account details are unavailable. This application cannot
            be approved.
          </p>
        ) : null}

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <CopyableUserId userId={application.userId} />
          </div>
          <DetailField
            label="Member Since"
            value={applicant ? formatDateTime(applicant.createdAt) : null}
          />
          <DetailField label="Phone" value={applicant?.phone} />
          <div className="sm:col-span-2">
            <DetailField label="Bio" value={applicant?.bio} />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
