"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
] as const;

const SORT_ITEMS: Record<string, string> = Object.fromEntries(
  SORT_OPTIONS.map((option) => [option.value, option.label]),
);

export function SupportTicketsSort() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeSort =
    searchParams.get("sort") === "oldest" ? "oldest" : "newest";

  function handleSortChange(value: string | null) {
    if (!value) return;

    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");

    if (value === "newest") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  return (
    <Select
      items={SORT_ITEMS}
      value={activeSort}
      onValueChange={handleSortChange}
    >
      <SelectTrigger
        aria-label="Sort support tickets"
        className="h-9 w-full bg-background sm:w-36"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
