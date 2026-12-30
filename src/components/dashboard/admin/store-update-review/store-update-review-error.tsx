import { AlertCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { StoreUpdateReviewRetryButton } from "./store-update-review-retry-button";

type StoreUpdateReviewErrorProps = {
  message: string;
};

export function StoreUpdateReviewError({
  message,
}: StoreUpdateReviewErrorProps) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col items-center gap-3 px-6 py-12 text-center sm:py-16">
        <AlertCircle
          className="size-8 text-muted-foreground"
          aria-hidden="true"
        />
        <div className="flex max-w-md flex-col gap-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Could not load store update requests
          </h2>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
        <StoreUpdateReviewRetryButton />
      </CardContent>
    </Card>
  );
}
