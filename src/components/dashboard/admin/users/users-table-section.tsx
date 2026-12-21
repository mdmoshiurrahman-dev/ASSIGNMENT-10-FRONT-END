import type { AdminUsersResult } from "./types";
import { UsersPagination } from "./users-pagination";
import { UsersTable } from "./users-table";

type UsersTableSectionProps = {
  getUsers: () => Promise<AdminUsersResult>;
};

export async function UsersTableSection({ getUsers }: UsersTableSectionProps) {
  const { users, meta } = await getUsers();

  return (
    <>
      <UsersTable users={users} />
      <UsersPagination
        currentPage={meta.currentPage}
        totalPages={meta.totalPages}
        totalCount={meta.totalCount}
        pageSize={meta.pageSize}
      />
    </>
  );
}
