"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

const STORE_INFO_ENDPOINT = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/store-info`;

export function SellerStoreInfoCancelButton() {
  const router = useRouter();
  const [isCancelling, setIsCancelling] = useState(false);

  async function handleCancel() {
    setIsCancelling(true);

    try {
      const token = await getJwtTokenInClient();
      if (!token) {
        toast.add({
          type: "error",
          description: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const res = await fetcher(STORE_INFO_ENDPOINT, token, "DELETE");
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        data?: string | null;
      } | null;

      if (!res.ok) {
        toast.add({
          type: "error",
          description:
            json?.data ??
            (res.status === 404
              ? "No pending store update request found."
              : "Failed to cancel store update request."),
        });
        return;
      }

      toast.add({
        type: "success",
        description:
          json?.data ?? "Store update request cancelled successfully.",
      });
      router.refresh();
    } catch {
      toast.add({
        type: "error",
        description: "Something went wrong while cancelling the request.",
      });
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      className="h-10 px-4"
      disabled={isCancelling}
      onClick={handleCancel}
    >
      {isCancelling ? <Spinner data-icon="inline-start" /> : null}
      {isCancelling ? "Cancelling..." : "Cancel Request"}
    </Button>
  );
}
