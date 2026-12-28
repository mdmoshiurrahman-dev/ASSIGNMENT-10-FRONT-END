"use client";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import { MAX_TAGS } from "./const_data/product-limits";
import { PRODUCT_TAG_GROUPS, PRODUCT_TAGS } from "./const_data/product-tags";

type TagSelectorProps = {
  selected: string[];
  onChange: (next: string[]) => void;
  disabled?: boolean;
};

export function TagSelector({
  selected,
  onChange,
  disabled = false,
}: TagSelectorProps) {
  const isFull = selected.length >= MAX_TAGS;
  const customTags = Array.from(
    new Set(selected.filter((tag) => !PRODUCT_TAGS.includes(tag))),
  );

  function toggleTag(tag: string) {
    if (selected.includes(tag)) {
      onChange(selected.filter((item) => item !== tag));
      return;
    }

    if (!isFull) {
      onChange([...selected, tag]);
    }
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border p-4">
      {customTags.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Current
          </p>

          <div className="flex flex-wrap gap-2">
            {customTags.map((tag) => (
              <Button
                key={tag}
                type="button"
                size="sm"
                variant="default"
                aria-pressed={true}
                disabled={disabled}
                onClick={() => toggleTag(tag)}
                className="h-8 rounded-full px-3"
              >
                <Check data-icon="inline-start" aria-hidden="true" />
                {tag}
              </Button>
            ))}
          </div>
        </div>
      )}

      {PRODUCT_TAG_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {group.label}
          </p>

          <div className="flex flex-wrap gap-2">
            {group.tags.map((tag) => {
              const isSelected = selected.includes(tag);

              return (
                <Button
                  key={tag}
                  type="button"
                  size="sm"
                  variant={isSelected ? "default" : "outline"}
                  aria-pressed={isSelected}
                  disabled={disabled || (!isSelected && isFull)}
                  onClick={() => toggleTag(tag)}
                  className="h-8 rounded-full px-3"
                >
                  {isSelected && (
                    <Check data-icon="inline-start" aria-hidden="true" />
                  )}
                  {tag}
                </Button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
