"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Eye } from "lucide-react";
import { useRouter } from "next/dist/client/components/navigation";
import React from "react";

const ReviewButton = ({ id, storeName }: { id: string; storeName: string }) => {
  const router = useRouter();
  const handelReviewClick = () => {
    router.push(`/dashboard/admin/sellers/${id}`);
  };

  return (
    <>
      <Button
        onClick={handelReviewClick}
        aria-label={`Review application from ${storeName}`}
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "cursor-pointer bg-primary/10 text-primary",
        )}
      >
        <Eye data-icon="inline-start" aria-hidden="true" />
        Review
      </Button>
    </>
  );
};

export default ReviewButton;
