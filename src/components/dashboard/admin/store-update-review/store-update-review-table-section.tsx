import { Suspense } from "react";

import { StoreUpdateReviewEmptyState } from "./store-update-review-empty-state";
import { StoreUpdateReviewError } from "./store-update-review-error";
import { StoreUpdateReviewPagination } from "./store-update-review-pagination";
import { StoreUpdateReviewTable } from "./store-update-review-table";
import type {
  AdminStoreUpdateRequestsFetchResult,
  StoreUpdateReviewStatus,
} from "./types";

type StoreUpdateReviewTableSectionProps = {
  getRequests: () => Promise<AdminStoreUpdateRequestsFetchResult>;
  status: StoreUpdateReviewStatus;
  search: string;
  clearSearchHref: string;
};

export async function StoreUpdateReviewTableSection({
  getRequests,
  status,
  search,
  clearSearchHref,
}: StoreUpdateReviewTableSectionProps) {
  const result = await getRequests();

  if (result.status === "error") {
    return <StoreUpdateReviewError message={result.message} />;
  }

  if (result.requests.length === 0) {
    return (
      <StoreUpdateReviewEmptyState
        status={status}
        search={search}
        clearSearchHref={clearSearchHref}
      />
    );
  }

  return (
    <>
      <StoreUpdateReviewTable requests={result.requests} />
      <Suspense fallback={null}>
        <StoreUpdateReviewPagination
          currentPage={result.meta.currentPage}
          totalPages={result.meta.totalPages}
          totalCount={result.meta.totalCount}
          pageSize={result.meta.pageSize}
        />
      </Suspense>
    </>
  );
}
