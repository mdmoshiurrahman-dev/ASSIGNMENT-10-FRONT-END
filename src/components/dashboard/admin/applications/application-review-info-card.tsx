import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";

import type { AdminSellerApplicationDetail } from "./types";

type ApplicationReviewInfoCardProps = {
  application: AdminSellerApplicationDetail;
  className?: string;
};

export function ApplicationReviewInfoCard({
  application,
  className,
}: ApplicationReviewInfoCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Review</CardTitle>
        <CardDescription>
          Final decision details for this application.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <dl className="grid gap-4">
          <DetailField
            label="Reviewed At"
            value={formatDateTime(application.reviewedAt)}
          />
          {application.status === "rejected" ? (
            <DetailField
              label="Rejection Reason"
              value={application.rejectionReason}
            />
          ) : null}
        </dl>
      </CardContent>
    </Card>
  );
}
