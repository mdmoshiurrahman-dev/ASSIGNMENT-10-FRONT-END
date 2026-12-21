"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ROLE_FILTER_OPTIONS, STATUS_FILTER_OPTIONS } from "./user-utils";

const DEFAULT_ROLE = "all";
const DEFAULT_STATUS = "all";
const SEARCH_DEBOUNCE_MS = 350;

function parseRole(value: string | null): string {
  if (!value) {
    return DEFAULT_ROLE;
  }

  return ROLE_FILTER_OPTIONS.some((option) => option.value === value)
    ? value
    : DEFAULT_ROLE;
}

function parseStatus(value: string | null): string {
  if (!value) {
    return DEFAULT_STATUS;
  }

  return STATUS_FILTER_OPTIONS.some((option) => option.value === value)
    ? value
    : DEFAULT_STATUS;
}

type FilterUpdates = {
  search?: string;
  role?: string;
  status?: string;
};

export function UsersFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchParam = searchParams.get("search") ?? "";
  const roleParam = parseRole(searchParams.get("role"));
  const statusParam = parseStatus(searchParams.get("status"));

  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [roleFilter, setRoleFilter] = useState(roleParam);
  const [statusFilter, setStatusFilter] = useState(statusParam);
  const [lastUrlFilters, setLastUrlFilters] = useState({
    search: searchParam,
    role: roleParam,
    status: statusParam,
  });

  // Keep local filter state in sync when the URL changes (back/forward or clear).
  if (
    lastUrlFilters.search !== searchParam ||
    lastUrlFilters.role !== roleParam ||
    lastUrlFilters.status !== statusParam
  ) {
    setLastUrlFilters({
      search: searchParam,
      role: roleParam,
      status: statusParam,
    });

    if (lastUrlFilters.search !== searchParam) {
      setSearchQuery(searchParam);
    }

    if (lastUrlFilters.role !== roleParam) {
      setRoleFilter(roleParam);
    }

    if (lastUrlFilters.status !== statusParam) {
      setStatusFilter(statusParam);
    }
  }

  const updateQueryParams = useCallback(
    (updates: FilterUpdates) => {
      const params = new URLSearchParams(searchParams.toString());

      if (updates.search !== undefined) {
        const search = updates.search.trim();
        if (search) {
          params.set("search", search);
        } else {
          params.delete("search");
        }
      }

      if (updates.role !== undefined) {
        if (updates.role === DEFAULT_ROLE) {
          params.delete("role");
        } else {
          params.set("role", updates.role);
        }
      }

      if (updates.status !== undefined) {
        if (updates.status === DEFAULT_STATUS) {
          params.delete("status");
        } else {
          params.set("status", updates.status);
        }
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
      updateQueryParams({ search: trimmedSearch });
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [searchQuery, searchParam, updateQueryParams]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    roleFilter !== DEFAULT_ROLE ||
    statusFilter !== DEFAULT_STATUS;

  function handleSearchChange(value: string) {
    setSearchQuery(value);
  }

  function handleClearSearch() {
    setSearchQuery("");
    updateQueryParams({ search: "" });
  }

  function handleRoleChange(value: string | null) {
    const nextRole = parseRole(value);
    setRoleFilter(nextRole);
    updateQueryParams({ role: nextRole });
  }

  function handleStatusChange(value: string | null) {
    const nextStatus = parseStatus(value);
    setStatusFilter(nextStatus);
    updateQueryParams({ status: nextStatus });
  }

  function handleClearFilters() {
    setSearchQuery("");
    setRoleFilter(DEFAULT_ROLE);
    setStatusFilter(DEFAULT_STATUS);
    updateQueryParams({
      search: "",
      role: DEFAULT_ROLE,
      status: DEFAULT_STATUS,
    });
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative w-full sm:max-w-sm sm:flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={searchQuery}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Search by name or email..."
          aria-label="Search users by name or email"
          className="h-8 pr-9 pl-8"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="Clear search"
            className="absolute top-1/2 right-1 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
        <Select
          items={ROLE_FILTER_OPTIONS}
          value={roleFilter}
          onValueChange={handleRoleChange}
        >
          <SelectTrigger
            className="w-full sm:w-[136px]"
            aria-label="Filter by role"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROLE_FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          items={STATUS_FILTER_OPTIONS}
          value={statusFilter}
          onValueChange={handleStatusChange}
        >
          <SelectTrigger
            className="w-full sm:w-[148px]"
            aria-label="Filter by account status"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleClearFilters}
          className="self-start text-muted-foreground hover:text-foreground sm:self-auto"
        >
          <X data-icon="inline-start" aria-hidden="true" />
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}
