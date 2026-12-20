import { Eye } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";

import type { AdminUser } from "./types";
import { UserRoleDropdown } from "./user-role-dropdown";
import { UserStatusDropdown } from "./user-status-dropdown";
import { getInitials } from "./user-utils";

export function UserTableRow({ user }: { user: AdminUser }) {
  return (
    <TableRow>
      <TableCell className="px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 max-w-[260px] sm:max-w-[320px]">
            <p className="truncate font-medium text-foreground">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell className="px-4 py-3">
        <UserRoleDropdown user={user} />
      </TableCell>

      <TableCell className="px-4 py-3">
        <UserStatusDropdown user={user} />
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={`View details for ${user.name}`}
        >
          <Eye data-icon="inline-start" aria-hidden="true" />
          View
        </Button>
      </TableCell>
    </TableRow>
  );
}
