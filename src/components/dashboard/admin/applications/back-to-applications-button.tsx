"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

const APPLICATIONS_LIST_PATH = "/dashboard/admin/sellers";

export function BackToApplicationsButton() {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push(APPLICATIONS_LIST_PATH);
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
      Back to seller applications
    </Button>
  );
}
