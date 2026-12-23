import { Card, CardContent } from "@/components/ui/card";

import { ProductsClearFiltersButton } from "./products-clear-filters-button";
import { ProductsEmptyIllustration } from "./products-empty-illustration";

type ProductsEmptyStateProps = {
  title: string;
  description: string;
  showClearFilters?: boolean;
};

export function ProductsEmptyState({
  title,
  description,
  showClearFilters = false,
}: ProductsEmptyStateProps) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:py-16">
        <ProductsEmptyIllustration />
        <div className="flex max-w-md flex-col gap-1.5">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {showClearFilters ? (
          <ProductsClearFiltersButton className="mt-1" />
        ) : null}
      </CardContent>
    </Card>
  );
}
