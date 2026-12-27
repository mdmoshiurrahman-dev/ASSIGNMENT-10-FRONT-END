"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

type QueryValue = string | number | null | undefined;

export function useExploreQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navigate = useCallback(
    (params: URLSearchParams) => {
      const query = params.toString();

      if (query === searchParams.toString()) return;

      router.push(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  const setQuery = useCallback(
    (updates: Record<string, QueryValue>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === undefined || value === "") {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      }

      // Any filter change goes back to page 1 unless the page itself is updated.
      if ("page" in updates) {
        if (Number(params.get("page")) <= 1) params.delete("page");
      } else {
        params.delete("page");
      }

      navigate(params);
    },
    [navigate, searchParams],
  );

  const clearFilters = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());

    for (const key of [
      "search",
      "category",
      "minPrice",
      "maxPrice",
      "rating",
      "fileType",
      "page",
    ]) {
      params.delete(key);
    }

    navigate(params);
  }, [navigate, searchParams]);

  return { setQuery, clearFilters };
}
