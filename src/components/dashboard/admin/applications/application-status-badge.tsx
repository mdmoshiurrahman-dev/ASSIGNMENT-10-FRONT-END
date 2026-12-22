import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { formatApplicationStatus } from "./application-utils";
import type { ApplicationStatus } from "./types";

const statusStyles: Record<ApplicationStatus, string> = {
  pending:
    "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]",
  approved:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  rejected:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type ApplicationStatusBadgeProps = {
  status: ApplicationStatus;
  className?: string;
};

export function ApplicationStatusBadge({
  status,
  className,
}: ApplicationStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-6 px-2.5 text-xs font-medium",
        statusStyles[status],
        className,
      )}
    >
      {formatApplicationStatus(status)}
    </Badge>
  );
}
