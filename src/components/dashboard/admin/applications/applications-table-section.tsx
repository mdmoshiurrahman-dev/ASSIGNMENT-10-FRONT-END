import type { AdminSellerApplicationsFetchResult } from "./types";
import { ApplicationsPagination } from "./applications-pagination";
import { ApplicationsTable } from "./applications-table";
import { ApplicationsTableError } from "./applications-table-error";

type ApplicationsTableSectionProps = {
  getApplications: () => Promise<AdminSellerApplicationsFetchResult>;
};

export async function ApplicationsTableSection({
  getApplications,
}: ApplicationsTableSectionProps) {
  const result = await getApplications();

  if (result.status === "error") {
    return <ApplicationsTableError message={result.message} />;
  }

  return (
    <>
      <ApplicationsTable applications={result.applications} />
      <ApplicationsPagination
        currentPage={result.meta.currentPage}
        totalPages={result.meta.totalPages}
        totalCount={result.meta.totalCount}
        pageSize={result.meta.pageSize}
      />
    </>
  );
}
