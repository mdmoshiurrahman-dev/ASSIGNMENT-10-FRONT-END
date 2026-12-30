import { TriangleAlert } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StoreUpdateReviewRejectionCardProps = {
  reason: string | null;
  className?: string;
};

export function StoreUpdateReviewRejectionCard({
  reason,
  className,
}: StoreUpdateReviewRejectionCardProps) {
  return (
    <Card
      className={cn(
        "border-destructive/20 bg-destructive/[0.04] ring-destructive/15",
        className,
      )}
    >
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
            <TriangleAlert className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Rejected by admin</h2>
            <p className="text-xs text-muted-foreground">
              Reason shared with the seller
            </p>
          </div>
        </div>

        <p className="rounded-lg border border-destructive/15 bg-background/60 px-3.5 py-3 text-sm leading-relaxed whitespace-pre-line text-foreground">
          {reason?.trim() || "No rejection reason provided."}
        </p>
      </CardContent>
    </Card>
  );
}
