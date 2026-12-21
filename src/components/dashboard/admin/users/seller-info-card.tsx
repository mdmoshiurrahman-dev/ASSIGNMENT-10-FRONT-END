import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import type { AdminUserDetail } from "./types";
import { DetailField } from "./user-detail-field";
import { formatDateTime } from "./user-detail-utils";
import { formatLabel } from "./user-utils";

const verificationStyles: Record<
  AdminUserDetail["verificationStatus"],
  string
> = {
  none: "border-border bg-muted text-muted-foreground",
  pending:
    "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]",
  approved:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  rejected:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type SellerInfoCardProps = {
  user: AdminUserDetail;
  className?: string;
};

export function SellerInfoCard({ user, className }: SellerInfoCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Seller Information</CardTitle>
        <CardDescription>
          Store and verification details for this seller.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Store Name" value={user.storeName} />
          <DetailField label="Contact Email" value={user.contactEmail} />
          <div className="sm:col-span-2">
            <DetailField
              label="Store Description"
              value={user.storeDescription}
            />
          </div>
        </dl>

        <Separator />

        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Verification Status">
            <Badge
              variant="outline"
              className={cn(
                "h-6 px-2.5 text-xs font-medium",
                verificationStyles[user.verificationStatus],
              )}
            >
              {formatLabel(user.verificationStatus)}
            </Badge>
          </DetailField>

          <DetailField label="Verified Seller">
            {user.isVerifiedSeller ? (
              <Badge
                variant="outline"
                className={cn(
                  "h-6 px-2.5 text-xs font-medium",
                  verificationStyles.approved,
                )}
              >
                Verified
              </Badge>
            ) : (
              <span className="text-muted-foreground">Not verified</span>
            )}
          </DetailField>

          <div className="sm:col-span-2">
            <DetailField
              label="Verified At"
              value={
                user.verifiedAt ? formatDateTime(user.verifiedAt) : null
              }
            />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
