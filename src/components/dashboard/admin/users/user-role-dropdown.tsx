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
import { formatLabel, USER_ROLE_OPTIONS } from "./user-utils";

const roleStyles: Record<AdminUser["role"], string> = {
  buyer: "border-border bg-muted text-muted-foreground",
  seller: "border-accent-foreground/15 bg-accent text-accent-foreground",
  admin: "border-primary/20 bg-primary/10 text-primary",
};

type UserRoleDropdownProps = {
  user: AdminUser;
};

export function UserRoleDropdown({ user }: UserRoleDropdownProps) {
  function handleRoleChange(role: AdminUser["role"]) {
    // TODO: Replace with the role update API call.
    console.log(`Role change requested for ${user.email}:`, role);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={`Change role for ${user.name}`}
            className={cn(
              "h-7 gap-1 rounded-full px-2.5 text-xs font-medium shadow-none",
              roleStyles[user.role],
            )}
          />
        }
      >
        {formatLabel(user.role)}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start">
        {USER_ROLE_OPTIONS.map((option) => {
          const isCurrent = option.value === user.role;

          return (
            <DropdownMenuItem
              key={option.value}
              disabled={isCurrent}
              onClick={() => handleRoleChange(option.value)}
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
