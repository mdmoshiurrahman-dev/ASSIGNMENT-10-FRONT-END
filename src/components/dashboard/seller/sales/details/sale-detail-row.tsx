import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SaleDetailRowProps = {
  label: string;
  mono?: boolean;
  children: ReactNode;
};

export function SaleDetailRow({
  label,
  mono = false,
  children,
}: SaleDetailRowProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 py-2.5 text-sm first:pt-0 last:pb-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          "min-w-0 text-right font-medium text-foreground",
          mono && "font-mono text-xs break-all",
        )}
      >
        {children}
      </dd>
    </div>
  );
}
