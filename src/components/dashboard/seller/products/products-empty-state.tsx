import Link from "next/link";
import { PackageOpen, Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { ProductsClearFiltersButton } from "./products-clear-filters-button";

type ProductsEmptyStateProps = {
  title: string;
  description: string;
  showClearFilters?: boolean;
  showAddProduct?: boolean;
};

export function ProductsEmptyState({
  title,
  description,
  showClearFilters = false,
  showAddProduct = false,
}: ProductsEmptyStateProps) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:py-16">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <PackageOpen className="size-8" aria-hidden="true" />
        </div>

        <div className="flex max-w-md flex-col gap-1.5">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>

        {showClearFilters ? (
          <ProductsClearFiltersButton className="mt-1" />
        ) : null}

        {showAddProduct ? (
          <Link
            href="/dashboard/seller/create"
            className={cn(
              buttonVariants({ size: "sm" }),
              "mt-1 cursor-pointer",
            )}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            Add Product
          </Link>
        ) : null}
      </CardContent>
    </Card>
  );
}
