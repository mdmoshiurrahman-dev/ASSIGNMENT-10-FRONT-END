import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  type AdminUsersResult,
  DEFAULT_ROLE_FILTER,
  DEFAULT_STATUS_FILTER,
  parsePage,
  parseRoleFilter,
  parseStatusFilter,
  UsersFilters,
  UsersTableSection,
  UsersTableSkeleton,
} from "@/components/dashboard/admin/users";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import type { AdminUserDocument } from "@/types";

type AdminUsersPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    role?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
};

function getQueryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function createEmptyUsersResult(page: number): AdminUsersResult {
  return {
    users: [],
    meta: {
      totalCount: 0,
      currentPage: page,
      totalPages: 0,
      pageSize: 0,
    },
  };
}

export default async function AdminUsersRoute({
  searchParams,
}: AdminUsersPageProps) {
  const params = await searchParams;
  const search = getQueryValue(params.search).trim();
  const role = parseRoleFilter(getQueryValue(params.role));
  const status = parseStatusFilter(getQueryValue(params.status));
  const page = parsePage(getQueryValue(params.page));

  async function getUsers(): Promise<AdminUsersResult> {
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
    query.set("page", String(page));

    const queryString = query.toString();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/users${
      queryString ? `?${queryString}` : ""
    }`;
    const token = await getJwtInServer();

    try {
      const res = await fetcher(url, token, "GET", undefined, "no-store");
      if (!res.ok) {
        return createEmptyUsersResult(page);
      }

      const userData: AdminUserDocument = await res.json();

      if (
        !userData.success ||
        !Array.isArray(userData.data) ||
        !userData.meta
      ) {
        return createEmptyUsersResult(page);
      }

      return {
        users: userData.data,
        meta: userData.meta,
      };
    } catch (error) {
      console.error("Failed to fetch admin users:", error);
      return createEmptyUsersResult(page);
    }
  }

  const filterKey = `${search}|${role}|${status}|${page}`;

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
        <UsersTableSection getUsers={getUsers} />
      </Suspense>
    </div>
  );
}
