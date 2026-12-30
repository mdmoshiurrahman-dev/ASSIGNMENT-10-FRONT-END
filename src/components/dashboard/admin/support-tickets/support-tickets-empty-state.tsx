import Link from "next/link";
import { Inbox } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type SupportTicketsEmptyStateProps = {
  hasActiveFilters: boolean;
};

export function SupportTicketsEmptyState({
  hasActiveFilters,
}: SupportTicketsEmptyStateProps) {
  return (
    <Card className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Inbox className="size-6" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h2 className="text-base font-semibold">No support tickets found</h2>
        <p className="text-sm text-muted-foreground">
          Try adjusting your search or filter criteria.
        </p>
      </div>
      {hasActiveFilters ? (
        <Button
          nativeButton={false}
          render={<Link href="/dashboard/admin/support-tickets" />}
          variant="outline"
          size="sm"
        >
          Reset filters
        </Button>
      ) : null}
    </Card>
  );
}
