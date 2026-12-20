"use client";

import { Check, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

import type { AdminUser } from "./types";
import { formatLabel, USER_STATUS_OPTIONS } from "./user-utils";

const statusStyles: Record<AdminUser["status"], string> = {
  active:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  blocked:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type UserStatusDropdownProps = {
  user: AdminUser;
};

export function UserStatusDropdown({ user }: UserStatusDropdownProps) {
  function handleStatusChange(status: AdminUser["status"]) {
    // TODO: Replace with the account status update API call.
    console.log(`Status change requested for ${user.email}:`, status);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={`Change status for ${user.name}`}
            className={cn(
              "h-7 gap-1 rounded-full px-2.5 text-xs font-medium shadow-none",
              statusStyles[user.status],
            )}
          />
        }
      >
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
        {formatLabel(user.status)}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start">
        {USER_STATUS_OPTIONS.map((option) => {
          const isCurrent = option.value === user.status;

          return (
            <DropdownMenuItem
              key={option.value}
              disabled={isCurrent}
              onClick={() => handleStatusChange(option.value)}
            >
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
