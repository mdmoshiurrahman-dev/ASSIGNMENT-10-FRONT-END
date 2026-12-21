import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SellerApplicationStatus } from "@/types";

type ApplicationBadgeStatus = SellerApplicationStatus | "new";

const badgeStyles: Record<ApplicationBadgeStatus, string> = {
  new: "border-border bg-muted text-muted-foreground",
  pending:
    "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]",
  approved:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  rejected:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

const badgeLabels: Record<ApplicationBadgeStatus, string> = {
  new: "New",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

type SellerApplicationStatusBadgeProps = {
  status: ApplicationBadgeStatus;
  className?: string;
};

export function SellerApplicationStatusBadge({
  status,
  className,
}: SellerApplicationStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-6 px-2.5 text-xs font-medium",
        badgeStyles[status],
        className,
      )}
    >
      {badgeLabels[status]}
    </Badge>
  );
}
