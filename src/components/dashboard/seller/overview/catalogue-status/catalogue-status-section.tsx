import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { CatalogueStatusChart } from "./catalogue-status-chart";
import type { CatalogueStatusFetchResult } from "./catalogue-status-types";

type CatalogueStatusSectionProps = {
  result: CatalogueStatusFetchResult;
};

export function CatalogueStatusSection({ result }: CatalogueStatusSectionProps) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="text-sm font-semibold text-foreground">
          Catalogue status
        </h2>
        <p className="text-xs text-muted-foreground">
          Current status. It does not change with the period.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Products by status
            </CardTitle>
            <CardDescription>
              Where your products are in the review process.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result.status === "ok" ? (
              <CatalogueStatusChart summary={result.data} />
            ) : (
              <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-border px-6 text-center text-sm text-muted-foreground">
                {result.message}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
