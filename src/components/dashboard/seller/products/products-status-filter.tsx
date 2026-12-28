"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  DEFAULT_SELLER_PRODUCT_STATUS,
  parseSellerProductStatusFilter,
  SELLER_PRODUCT_STATUS_OPTIONS,
} from "./product-utils";

export function ProductsStatusFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const statusParam = parseSellerProductStatusFilter(
    searchParams.get("status"),
  );
  const [statusFilter, setStatusFilter] = useState(statusParam);
  const [lastUrlStatus, setLastUrlStatus] = useState(statusParam);

  if (lastUrlStatus !== statusParam) {
    setLastUrlStatus(statusParam);
    setStatusFilter(statusParam);
  }

  const handleStatusChange = useCallback(
    (value: string | null) => {
      const nextStatus = parseSellerProductStatusFilter(value);
      const params = new URLSearchParams(searchParams.toString());

      // Changing the status filter should return the user to the first page.
      params.delete("page");

      if (nextStatus === DEFAULT_SELLER_PRODUCT_STATUS) {
        params.delete("status");
      } else {
        params.set("status", nextStatus);
      }

      setStatusFilter(nextStatus);

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  return (
    <Select
      items={SELLER_PRODUCT_STATUS_OPTIONS}
      value={statusFilter}
      onValueChange={handleStatusChange}
    >
      <SelectTrigger
        className="h-9 w-full bg-background sm:w-[150px]"
        aria-label="Filter products by status"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {SELLER_PRODUCT_STATUS_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
