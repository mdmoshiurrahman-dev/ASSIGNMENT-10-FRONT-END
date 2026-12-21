"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

const USERS_LIST_PATH = "/dashboard/admin/users";

export function BackToUsersButton() {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push(USERS_LIST_PATH);
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleBack}
      className="w-fit cursor-pointer"
    >
      <ArrowLeft data-icon="inline-start" aria-hidden="true" />
      Back to users
    </Button>
  );
}
