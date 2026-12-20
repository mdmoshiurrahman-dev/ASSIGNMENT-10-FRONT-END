"use client";

import { Check, ChevronDown, Eye } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

import type { AdminUser } from "./types";
import {
  formatLabel,
  getInitials,
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
} from "./user-utils";

const roleStyles: Record<AdminUser["role"], string> = {
  buyer: "border-border bg-muted text-muted-foreground",
  seller: "border-accent-foreground/15 bg-accent text-accent-foreground",
  admin: "border-primary/20 bg-primary/10 text-primary",
};

const statusStyles: Record<AdminUser["status"], string> = {
  active:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  blocked:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type RowDropdownProps = {
  field: "role" | "status";
  userName: string;
  value: string;
  options: readonly { value: string; label: string }[];
  toneClassName: string;
};

function RowDropdown({
  field,
  userName,
  value,
  options,
  toneClassName,
}: RowDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={`Change ${field} for ${userName}`}
            className={cn(
              "h-7 gap-1 rounded-full px-2.5 text-xs font-medium shadow-none",
              toneClassName,
            )}
          />
        }
      >
        {field === "status" ? (
          <span
            className="size-1.5 rounded-full bg-current"
            aria-hidden="true"
          />
        ) : null}
        {formatLabel(value)}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start">
        {options.map((option) => {
          const isCurrent = option.value === value;

          return (
            <DropdownMenuItem key={option.value} disabled={isCurrent}>
              <Check
                className={cn(isCurrent ? "opacity-100" : "opacity-0")}
                aria-hidden="true"
              />
              {option.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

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
        <RowDropdown
          field="role"
          userName={user.name}
          value={user.role}
          options={USER_ROLE_OPTIONS}
          toneClassName={roleStyles[user.role]}
        />
      </TableCell>

      <TableCell className="px-4 py-3">
        <RowDropdown
          field="status"
          userName={user.name}
          value={user.status}
          options={USER_STATUS_OPTIONS}
          toneClassName={statusStyles[user.status]}
        />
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
