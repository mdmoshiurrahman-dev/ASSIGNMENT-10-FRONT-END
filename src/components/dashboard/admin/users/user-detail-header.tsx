import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { AdminUserDetail } from "./types";
import { formatLabel, getInitials } from "./user-utils";

const roleStyles: Record<AdminUserDetail["role"], string> = {
  buyer: "border-border bg-muted text-muted-foreground",
  seller: "border-accent-foreground/15 bg-accent text-accent-foreground",
  admin: "border-primary/20 bg-primary/10 text-primary",
};

const statusStyles: Record<AdminUserDetail["status"], string> = {
  active:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  blocked:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type UserDetailHeaderProps = {
  user: AdminUserDetail;
  className?: string;
};

export function UserDetailHeader({ user, className }: UserDetailHeaderProps) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-14 shrink-0">
            {user.image ? (
              <AvatarImage src={user.image} alt={user.name} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-base font-semibold text-primary">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold tracking-tight">
              {user.name}
            </h1>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn(
              "h-6 px-2.5 text-xs font-medium",
              roleStyles[user.role],
            )}
          >
            {formatLabel(user.role)}
          </Badge>

          <Badge
            variant="outline"
            className={cn(
              "h-6 gap-1.5 px-2.5 text-xs font-medium",
              statusStyles[user.status],
            )}
          >
            <span
              className="size-1.5 rounded-full bg-current"
              aria-hidden="true"
            />
            {formatLabel(user.status)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
