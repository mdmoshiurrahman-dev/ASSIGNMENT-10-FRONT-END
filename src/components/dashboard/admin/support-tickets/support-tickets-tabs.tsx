import Link from "next/link";

import { cn } from "@/lib/utils";

import { buildSupportTicketsHref } from "./support-tickets-utils";

export type SupportTicketStatusTab = "all" | "open" | "resolved";

type SupportTicketsTabsProps = {
  activeStatus: SupportTicketStatusTab;
  sort: string;
  counts: {
    all: number;
    open: number;
    resolved: number;
  };
};

const STATUS_TABS: { value: SupportTicketStatusTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "resolved", label: "Resolved" },
];

export function SupportTicketsTabs({
  activeStatus,
  sort,
  counts,
}: SupportTicketsTabsProps) {
  return (
    <nav
      aria-label="Ticket status filter"
      className="inline-flex w-fit items-center gap-0.5 rounded-lg border border-border bg-muted/60 p-0.5"
    >
      {STATUS_TABS.map((tab) => {
        const isActive = activeStatus === tab.value;

        return (
          <Link
            key={tab.value}
            href={buildSupportTicketsHref({
              status: tab.value,
              sort,
            })}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors sm:text-sm",
              isActive
                ? "bg-card font-semibold text-foreground shadow-sm"
                : "font-medium text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
            <span className="rounded-full bg-muted px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
              {counts[tab.value]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
