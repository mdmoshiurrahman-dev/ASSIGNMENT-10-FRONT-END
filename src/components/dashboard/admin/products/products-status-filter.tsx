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
  DEFAULT_PRODUCT_STATUS_FILTER,
  parseProductStatusFilter,
  PRODUCT_STATUS_FILTER_OPTIONS,
} from "./product-utils";

export function ProductsStatusFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const statusParam = parseProductStatusFilter(searchParams.get("status"));
  const [statusFilter, setStatusFilter] = useState(statusParam);
  const [lastUrlStatus, setLastUrlStatus] = useState(statusParam);

  if (lastUrlStatus !== statusParam) {
    setLastUrlStatus(statusParam);
    setStatusFilter(statusParam);
  }

  const handleStatusChange = useCallback(
    (value: string | null) => {
      const nextStatus = parseProductStatusFilter(value);
      const params = new URLSearchParams(searchParams.toString());

      params.delete("page");

      if (nextStatus === DEFAULT_PRODUCT_STATUS_FILTER) {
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
      items={PRODUCT_STATUS_FILTER_OPTIONS}
      value={statusFilter}
      onValueChange={handleStatusChange}
    >
      <SelectTrigger
        className="w-full bg-background sm:w-[148px]"
        aria-label="Filter products by status"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {PRODUCT_STATUS_FILTER_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
