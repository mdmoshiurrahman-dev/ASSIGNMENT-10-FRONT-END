"use client";

import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PurchaseDetailRetryButton() {
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => router.refresh()}
      className="cursor-pointer"
    >
      <RefreshCw data-icon="inline-start" aria-hidden="true" />
      Try again
    </Button>
  );
}
