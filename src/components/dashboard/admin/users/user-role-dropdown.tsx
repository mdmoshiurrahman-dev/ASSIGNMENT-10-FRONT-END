"use client";

import { useRouter } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { cn } from "@/lib/utils";

import type { AdminUser } from "./types";
import { formatLabel, USER_ROLE_OPTIONS } from "./user-utils";

const roleStyles: Record<AdminUser["role"], string> = {
  buyer: "border-border bg-muted text-muted-foreground",
  seller: "border-accent-foreground/15 bg-accent text-accent-foreground",
  admin: "border-primary/20 bg-primary/10 text-primary",
};

type UpdateUserRoleResponse = {
  success?: boolean;
  message?: string;
};

type UserRoleDropdownProps = {
  user: AdminUser;
};

export function UserRoleDropdown({ user }: UserRoleDropdownProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleRoleChange(role: AdminUser["role"]) {
    if (role === user.role || isUpdating) {
      return;
    }

    setIsUpdating(true);

    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        toast.add({
          type: "error",
          description: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/users/${user._id}/role`,
        token,
        "PATCH",
        { role },
      );

      const data = (await res.json().catch(() => null)) as
        | UpdateUserRoleResponse
        | null;

      if (!res.ok || !data?.success) {
        toast.add({
          type: "error",
          description: data?.message || "Failed to update user role.",
        });
        return;
      }

      toast.add({
        type: "success",
        description: `${user.name} is now ${formatLabel(role)}.`,
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to update user role:", error);
      toast.add({
        type: "error",
        description: "Failed to update user role. Please try again.",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isUpdating}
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
              disabled={isCurrent || isUpdating}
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
