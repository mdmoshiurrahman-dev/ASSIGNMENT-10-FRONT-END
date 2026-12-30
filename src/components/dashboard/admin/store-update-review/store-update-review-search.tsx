"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { Input } from "@/components/ui/input";

const SEARCH_DEBOUNCE_MS = 350;

export function StoreUpdateReviewSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchParam = searchParams.get("search") ?? "";
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [lastUrlSearch, setLastUrlSearch] = useState(searchParam);

  // Keep local input state in sync when the URL changes (back/forward or clear).
  if (lastUrlSearch !== searchParam) {
    setLastUrlSearch(searchParam);
    setSearchQuery(searchParam);
  }

  const updateSearchParam = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());

      // Changing the search should return the user to the first page.
      params.delete("page");

      const trimmedSearch = value.trim();
      if (trimmedSearch) {
        params.set("search", trimmedSearch);
      } else {
        params.delete("search");
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    const trimmedSearch = searchQuery.trim();

    if (trimmedSearch === searchParam) {
      return;
    }

    const timeout = window.setTimeout(() => {
      updateSearchParam(trimmedSearch);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [searchQuery, searchParam, updateSearchParam]);

  function handleClearSearch() {
    setSearchQuery("");
    updateSearchParam("");
  }

  return (
    <div className="relative w-full lg:max-w-sm">
      <Search
        className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search by seller, email, or store name..."
        aria-label="Search store update requests by seller name, email, or store name"
        className="h-9 bg-background pr-9 pl-8"
      />
      {searchQuery ? (
        <button
          type="button"
          onClick={handleClearSearch}
          aria-label="Clear search"
          className="absolute top-1/2 right-1 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
