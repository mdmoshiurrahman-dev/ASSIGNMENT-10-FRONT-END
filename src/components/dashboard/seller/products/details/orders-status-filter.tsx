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
  DEFAULT_SELLER_ORDER_FILTER_STATUS,
  parseSellerOrderFilterStatus,
  SELLER_ORDER_FILTER_OPTIONS,
} from "./product-detail-utils";

export function OrdersStatusFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const statusParam = parseSellerOrderFilterStatus(
    searchParams.get("orderStatus"),
  );
  const [statusFilter, setStatusFilter] = useState(statusParam);
  const [lastUrlStatus, setLastUrlStatus] = useState(statusParam);

  if (lastUrlStatus !== statusParam) {
    setLastUrlStatus(statusParam);
    setStatusFilter(statusParam);
  }

  const handleStatusChange = useCallback(
    (value: string | null) => {
      const nextStatus = parseSellerOrderFilterStatus(value);
      const params = new URLSearchParams(searchParams.toString());

      // Changing the order filter should return the user to the first page.
      params.delete("orderPage");

      if (nextStatus === DEFAULT_SELLER_ORDER_FILTER_STATUS) {
        params.delete("orderStatus");
      } else {
        params.set("orderStatus", nextStatus);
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
      items={SELLER_ORDER_FILTER_OPTIONS}
      value={statusFilter}
      onValueChange={handleStatusChange}
    >
      <SelectTrigger
        className="h-9 w-full bg-background sm:w-[150px]"
        aria-label="Filter orders by payment status"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {SELLER_ORDER_FILTER_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
