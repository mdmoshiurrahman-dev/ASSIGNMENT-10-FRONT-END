"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

const USERS_LIST_PATH = "/dashboard/admin/users";

export function BackButton({ path }: { path: string }) {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push(path);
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
      Back
    </Button>
  );
}

export { BackButton as BackToUsersButton };

