import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DetailFieldProps = {
  label: string;
  value?: string | null;
  mono?: boolean;
  children?: ReactNode;
};

export function DetailField({
  label,
  value,
  mono,
  children,
}: DetailFieldProps) {
  const text = value?.trim();

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd
        className={cn(
          "text-sm break-words text-foreground",
          mono && "font-mono text-xs break-all",
          !text && !children && "text-muted-foreground",
        )}
      >
        {children ?? (text || "Not provided")}
      </dd>
    </div>
  );
}
