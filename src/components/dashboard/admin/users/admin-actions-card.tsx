import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { AdminUserDetail } from "./types";
import { UserRoleDropdown } from "./user-role-dropdown";
import { UserStatusDropdown } from "./user-status-dropdown";

type AdminActionsCardProps = {
  user: AdminUserDetail;
  className?: string;
};

export function AdminActionsCard({ user, className }: AdminActionsCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Admin Actions</CardTitle>
        <CardDescription>
          Manage this user&apos;s role and account status.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-medium">Role</p>
            <p className="text-xs text-muted-foreground">
              Change the role of this user.
            </p>
          </div>

          <UserRoleDropdown user={user} />
        </div>

        <Separator />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-medium">Account status</p>
            <p className="text-xs text-muted-foreground">
              Block or unblock this account.
            </p>
          </div>

          <UserStatusDropdown user={user} />
        </div>
      </CardContent>
    </Card>
  );
}
