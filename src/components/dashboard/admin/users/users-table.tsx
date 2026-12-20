"use client";

import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import type { AdminUser } from "./types";
import { UserTableRow } from "./user-table-row";

const columns = [
  { label: "User", className: "px-4" },
  { label: "Role", className: "px-4" },
  { label: "Status", className: "px-4" },
  { label: "Actions", className: "px-4 text-right" },
];

export function UsersTable({ users }: { users: AdminUser[] }) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <Table className="min-w-[640px]">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead
                key={column.label}
                className={cn(
                  "h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase",
                  column.className,
                )}
              >
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-sm text-muted-foreground"
              >
                No users found.
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <UserTableRow key={user._id} user={user} />
            ))
          )}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>
    </Card>
  );
}
