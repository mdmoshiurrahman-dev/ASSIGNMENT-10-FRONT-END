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
import { formatLabel, USER_STATUS_OPTIONS } from "./user-utils";

const statusStyles: Record<AdminUser["status"], string> = {
  active:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  blocked:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

type UpdateUserStatusResponse = {
  success?: boolean;
  message?: string;
};

type UserStatusDropdownProps = {
  user: AdminUser;
};

export function UserStatusDropdown({ user }: UserStatusDropdownProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleStatusChange(status: AdminUser["status"]) {
    if (status === user.status || isUpdating) {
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
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/users/${user._id}/status`,
        token,
        "PATCH",
        { status },
      );

      const data = (await res.json().catch(() => null)) as
        | UpdateUserStatusResponse
        | null;

      if (!res.ok || !data?.success) {
        toast.add({
          type: "error",
          description: data?.message || "Failed to update user status.",
        });
        return;
      }

      toast.add({
        type: "success",
        description: `${user.name} is now ${formatLabel(status)}.`,
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to update user status:", error);
      toast.add({
        type: "error",
        description: "Failed to update user status. Please try again.",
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
              disabled={isCurrent || isUpdating}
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
