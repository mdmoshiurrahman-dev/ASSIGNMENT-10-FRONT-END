"use client";

import { X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";

type OrdersClearFiltersButtonProps = {
  className?: string;
};

export function OrdersClearFiltersButton({
  className,
}: OrdersClearFiltersButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleClearFilters() {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("search");
    params.delete("status");
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleClearFilters}
      className={className ? `cursor-pointer ${className}` : "cursor-pointer"}
    >
      <X data-icon="inline-start" aria-hidden="true" />
      Clear filters
    </Button>
  );
}
