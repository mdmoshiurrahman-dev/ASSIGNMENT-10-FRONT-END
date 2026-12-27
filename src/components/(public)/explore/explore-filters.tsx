"use client";

import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { ExploreState } from "./types";
import { useExploreQuery } from "./use-explore-query";

type ExploreFilterFieldsProps = {
  filters: Pick<
    ExploreState,
    "category" | "minPrice" | "maxPrice" | "rating" | "fileType"
  >;
  categories: string[];
  fileTypes: string[];
  onChange: (patch: Partial<ExploreState>) => void;
  idPrefix?: string;
};

type ExploreFiltersProps = {
  filters: Pick<
    ExploreState,
    "category" | "minPrice" | "maxPrice" | "rating" | "fileType"
  >;
  categories: string[];
  fileTypes: string[];
  hasActiveFilters: boolean;
};

const RATING_OPTIONS = [
  { value: "all", label: "All ratings" },
  { value: "4", label: "4★ & up" },
  { value: "3", label: "3★ & up" },
  { value: "2", label: "2★ & up" },
  { value: "1", label: "1★ & up" },
];

function optionsMap(options: { value: string; label: string }[]) {
  return Object.fromEntries(options.map((option) => [option.value, option.label]));
}

export function ExploreFilterFields({
  filters,
  categories,
  fileTypes,
  onChange,
  idPrefix = "filter",
}: ExploreFilterFieldsProps) {
  const categoryItems = {
    all: "All categories",
    ...Object.fromEntries(categories.map((category) => [category, category])),
  };
  const fileTypeItems = {
    all: "All file types",
    ...Object.fromEntries(fileTypes.map((fileType) => [fileType, fileType])),
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-category`}
          className="text-xs font-medium text-muted-foreground"
        >
          Category
        </label>
        <Select
          items={categoryItems}
          value={filters.category || "all"}
          onValueChange={(value) =>
            onChange({
              category: value && value !== "all" ? value : "",
            })
          }
        >
          <SelectTrigger
            id={`${idPrefix}-category`}
            className="h-9 w-full"
            aria-label="Filter by category"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          Price range (৳)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Min"
            aria-label="Minimum price"
            value={filters.minPrice}
            onChange={(event) => onChange({ minPrice: event.target.value })}
            className="h-9"
          />
          <Input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Max"
            aria-label="Maximum price"
            value={filters.maxPrice}
            onChange={(event) => onChange({ maxPrice: event.target.value })}
            className="h-9"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-rating`}
          className="text-xs font-medium text-muted-foreground"
        >
          Rating
        </label>
        <Select
          items={optionsMap(RATING_OPTIONS)}
          value={filters.rating || "all"}
          onValueChange={(value) =>
            onChange({ rating: value && value !== "all" ? value : "" })
          }
        >
          <SelectTrigger
            id={`${idPrefix}-rating`}
            className="h-9 w-full"
            aria-label="Filter by rating"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {RATING_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-file-type`}
          className="text-xs font-medium text-muted-foreground"
        >
          File type
        </label>
        <Select
          items={fileTypeItems}
          value={filters.fileType || "all"}
          onValueChange={(value) =>
            onChange({ fileType: value && value !== "all" ? value : "" })
          }
        >
          <SelectTrigger
            id={`${idPrefix}-file-type`}
            className="h-9 w-full"
            aria-label="Filter by file type"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All file types</SelectItem>
            {fileTypes.map((fileType) => (
              <SelectItem key={fileType} value={fileType}>
                {fileType}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function ExploreFilters({
  filters,
  categories,
  fileTypes,
  hasActiveFilters,
}: ExploreFiltersProps) {
  const { setQuery, clearFilters } = useExploreQuery();

  return (
    <Card className="h-fit lg:sticky lg:top-24">
      <CardHeader className="pb-1">
        <CardTitle className="flex items-center gap-2 text-base">
          <SlidersHorizontal className="size-4 text-primary" aria-hidden="true" />
          Filters
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <ExploreFilterFields
          filters={filters}
          categories={categories}
          fileTypes={fileTypes}
          onChange={(patch) => setQuery(patch)}
        />

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={clearFilters}
          disabled={!hasActiveFilters}
          className="w-full"
        >
          Clear filters
        </Button>
      </CardContent>
    </Card>
  );
}
