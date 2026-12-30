import Link from "next/link";

import {
  buildStoreUpdateReviewHref,
  STORE_UPDATE_REVIEW_TABS,
} from "./store-update-review-utils";
import type { StoreUpdateReviewStatus } from "./types";

type StoreUpdateReviewTabsProps = {
  activeStatus: StoreUpdateReviewStatus;
  search: string;
};

export function StoreUpdateReviewTabs({
  activeStatus,
  search,
}: StoreUpdateReviewTabsProps) {
  return (
    <nav
      aria-label="Store update request status"
      className="inline-flex w-fit items-center gap-0.5 rounded-lg border border-border bg-muted/60 p-0.5"
    >
      {STORE_UPDATE_REVIEW_TABS.map((option) => {
        const isActive = option.value === activeStatus;

        return (
          <Link
            key={option.value}
            href={buildStoreUpdateReviewHref({
              status: option.value,
              search,
            })}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "rounded-md bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-sm sm:text-sm"
                : "rounded-md px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
            }
          >
            {option.label}
          </Link>
        );
      })}
    </nav>
  );
}
