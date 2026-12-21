import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  DEFAULT_ROLE_FILTER,
  DEFAULT_STATUS_FILTER,
  parsePage,
  parseRoleFilter,
  parseStatusFilter,
  UsersFilters,
  UsersPagination,
  UsersTable,
  UsersTableSkeleton,
} from "@/components/dashboard/admin/users";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import { getSessionFormServer } from "@/lib/getSessionFormServer";
import type { AdminUserDocument } from "@/types";

type AdminUsersPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    role?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

// Temporary placeholder until the API returns pagination metadata.
const PLACEHOLDER_TOTAL_PAGES = 5;

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function AdminUsersRoute({
  searchParams,
}: AdminUsersPageProps) {
  const params = await searchParams;
  const search = getQueryValue(params.search).trim();
  const role = parseRoleFilter(getQueryValue(params.role));
  const status = parseStatusFilter(getQueryValue(params.status));
  const page = parsePage(getQueryValue(params.page));

  async function getUsers(): Promise<AdminUserDocument["data"]> {
    const query = new URLSearchParams();

    if (search) {
      query.set("search", search);
    }
    if (role !== DEFAULT_ROLE_FILTER) {
      query.set("role", role);
    }
    if (status !== DEFAULT_STATUS_FILTER) {
      query.set("status", status);
    }

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/users${
      queryString ? `?${queryString}` : ""
    }`;
    const [token, session] = await Promise.all([
      getJwtInServer(),
      getSessionFormServer(),
    ]);
    const currentUserId = session?.user.id;

    try {
      const res = await fetcher(url, token, "GET", undefined, "no-store");
      if (!res.ok) {
        return [];
      }

      const userData: AdminUserDocument = await res.json();

      return userData.success && Array.isArray(userData.data)
        ? userData.data.filter((user) => user._id !== currentUserId)
        : [];
    } catch (error) {
      console.error("Failed to fetch admin users:", error);
      return [];
    }
  }

  const filterKey = `${search}|${role}|${status}`;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">
          View users, manage roles, and control account status.
        </p>
      </header>

      <Suspense fallback={<div className="h-8" />}>
        <UsersFilters />
      </Suspense>
      <Suspense key={filterKey} fallback={<UsersTableSkeleton />}>
        <UsersTable getUsers={getUsers} />
      </Suspense>
      <Suspense fallback={<div className="h-9" />}>
        <UsersPagination
          currentPage={page}
          totalPages={PLACEHOLDER_TOTAL_PAGES}
        />
      </Suspense>
    </div>
  );
}
