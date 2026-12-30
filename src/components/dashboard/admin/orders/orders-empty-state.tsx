import { ReceiptText } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { OrdersClearFiltersButton } from "./orders-clear-filters-button";

type OrdersEmptyStateProps = {
  title?: string;
  description?: string;
  showClearFilters?: boolean;
};

export function OrdersEmptyState({
  title,
  description,
  showClearFilters = false,
}: OrdersEmptyStateProps) {
  const resolvedTitle =
    title ??
    (showClearFilters ? "No orders match your filters" : "No orders yet");
  const resolvedDescription =
    description ??
    (showClearFilters
      ? "Try a different search term or payment status to find the order you're looking for."
      : "Orders will appear here once buyers start purchasing products.");

  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:py-16">
        <span
          className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"
          aria-hidden="true"
        >
          <ReceiptText className="size-6" />
        </span>
        <div className="flex max-w-md flex-col gap-1.5">
          <h2 className="text-lg font-semibold tracking-tight">
            {resolvedTitle}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {resolvedDescription}
          </p>
        </div>
        {showClearFilters ? (
          <OrdersClearFiltersButton className="mt-1" />
        ) : null}
      </CardContent>
    </Card>
  );
}
