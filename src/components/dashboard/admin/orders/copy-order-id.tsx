"use client";

import { Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type CopyOrderIdProps = {
  orderId: string;
};

export function CopyOrderId({ orderId }: CopyOrderIdProps) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(orderId);
      toast.add({
        type: "success",
        description: "Order ID copied to clipboard.",
      });
    } catch (error) {
      console.error("Failed to copy order ID:", error);
      toast.add({
        type: "error",
        description: "Failed to copy order ID.",
      });
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      aria-label="Copy order ID"
      title="Copy order ID"
      onClick={handleCopy}
      className="cursor-pointer text-muted-foreground hover:text-foreground"
    >
      <Copy aria-hidden="true" />
    </Button>
  );
}
