import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

import { BackButton } from "@/components/dashboard/admin/users/back-to-users-button";
import { Card, CardContent } from "@/components/ui/card";

type StoreUpdateReviewDetailFallbackProps = {
  title: string;
  message: string;
  children?: ReactNode;
};

export function StoreUpdateReviewDetailFallback({
  title,
  message,
  children,
}: StoreUpdateReviewDetailFallbackProps) {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="/dashboard/admin/store-update-review" />

      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <AlertCircle className="size-7" aria-hidden="true" />
          </span>
          <div className="flex max-w-sm flex-col gap-1">
            <h1 className="text-lg font-semibold">{title}</h1>
            <p className="text-sm text-muted-foreground">{message}</p>
          </div>
          {children}
        </CardContent>
      </Card>
    </div>
  );
}
