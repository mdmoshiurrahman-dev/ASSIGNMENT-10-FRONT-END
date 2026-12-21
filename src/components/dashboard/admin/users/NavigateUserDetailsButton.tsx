"use client";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useRouter } from "next/dist/client/components/navigation";
import React from "react";

const NavigateUserDetailsButton = ({
  userId,
  name,
}: {
  userId: string;
  name: string;
}) => {
  const router = useRouter();
  const handleNavigate = () => {
    router.push(`/dashboard/admin/users/${userId}`);
  };

  return (
    <>
      <Button
        className="cursor-pointer"
        onClick={handleNavigate}
        type="button"
        variant="ghost"
        size="sm"
        aria-label={`View details for ${name}`}
      >
        <Eye data-icon="inline-start" aria-hidden="true" />
        View
      </Button>
    </>
  );
};

export default NavigateUserDetailsButton;
