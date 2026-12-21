"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

import { DetailField } from "./user-detail-field";

type CopyableUserIdProps = {
  userId: string;
};

export function CopyableUserId({ userId }: CopyableUserIdProps) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(userId);
      toast.add({
        type: "success",
        description: "User ID copied to clipboard.",
      });
    } catch (error) {
      console.error("Failed to copy user ID:", error);
      toast.add({
        type: "error",
        description: "Failed to copy user ID.",
      });
    }
  }

  return (
    <div className="flex items-end gap-2">
      <div className="min-w-0 flex-1">
        <DetailField label="User ID" value={userId} mono />
      </div>
      <Button
        type="button"
        variant="outline"
        size="xs"
        aria-label="Copy user ID"
        title="Copy user ID"
        onClick={handleCopy}
        className="cursor-pointer"
      >
        <Copy aria-hidden="true" />
      </Button>
    </div>
  );
}
