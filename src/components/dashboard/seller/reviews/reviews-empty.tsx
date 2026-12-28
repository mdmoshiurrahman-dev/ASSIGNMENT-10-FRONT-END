import Link from "next/link";
import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ReviewsEmptyProps = {
  hasFilters: boolean;
  basePath: string;
};

export function ReviewsEmpty({ hasFilters, basePath }: ReviewsEmptyProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <SearchX className="size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">
            {hasFilters ? "No reviews match your filters" : "No reviews yet"}
          </h2>
          <p className="max-w-sm text-sm break-words text-muted-foreground">
            {hasFilters
              ? "Try a different search, product, or rating filter."
              : "Reviews from buyers will appear here once your products get reviewed."}
          </p>
        </div>
        {hasFilters ? (
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href={basePath} />}
          >
            Clear filters
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
