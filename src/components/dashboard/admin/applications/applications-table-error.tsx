import { AlertCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { ApplicationsRetryButton } from "./applications-retry-button";

type ApplicationsTableErrorProps = {
  message: string;
};

export function ApplicationsTableError({
  message,
}: ApplicationsTableErrorProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
        <AlertCircle
          className="size-8 text-muted-foreground"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">
            Could not load seller applications
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
        </div>
        <ApplicationsRetryButton />
      </CardContent>
    </Card>
  );
}
