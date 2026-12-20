"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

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

export function UsersFilters() {
  // UI-only state for now. Filtering and searching are not wired up yet.
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState(DEFAULT_ROLE);
  const [statusFilter, setStatusFilter] = useState(DEFAULT_STATUS);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    roleFilter !== DEFAULT_ROLE ||
    statusFilter !== DEFAULT_STATUS;

  function handleClearFilters() {
    setSearchQuery("");
    setRoleFilter(DEFAULT_ROLE);
    setStatusFilter(DEFAULT_STATUS);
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
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by name or email..."
          aria-label="Search users by name or email"
          className="h-8 pr-9 pl-8"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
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
          onValueChange={(value) => setRoleFilter(value ?? DEFAULT_ROLE)}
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
          onValueChange={(value) => setStatusFilter(value ?? DEFAULT_STATUS)}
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
