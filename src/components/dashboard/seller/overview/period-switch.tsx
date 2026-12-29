import Link from "next/link";

import { buildOverviewHref, OVERVIEW_PERIOD_OPTIONS } from "./overview-utils";
import type { OverviewPeriod } from "./types";

type PeriodSwitchProps = {
  period: OverviewPeriod;
};

export function PeriodSwitch({ period }: PeriodSwitchProps) {
  return (
    <nav
      aria-label="Select time period"
      className="inline-flex w-fit items-center gap-0.5 rounded-lg border border-border bg-muted/60 p-0.5"
    >
      {OVERVIEW_PERIOD_OPTIONS.map((option) => {
        const isActive = option.value === period;

        return (
          <Link
            key={option.value}
            href={buildOverviewHref(option.value)}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "rounded-md bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm sm:text-sm"
                : "rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
            }
          >
            {option.shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}
