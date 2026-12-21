import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TableCell, TableRow } from "@/components/ui/table";

import type { AdminUser } from "./types";
import { UserRoleDropdown } from "./user-role-dropdown";
import { UserStatusDropdown } from "./user-status-dropdown";
import { getInitials } from "./user-utils";
import NavigateUserDetailsButton from "./NavigateUserDetailsButton";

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
       <NavigateUserDetailsButton userId={user._id} name={user.name} />
      </TableCell>
    </TableRow>
  );
}
