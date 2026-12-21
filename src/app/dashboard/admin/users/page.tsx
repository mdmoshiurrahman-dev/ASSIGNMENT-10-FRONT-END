import { Suspense } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  UsersFilters,
  UsersTable,
  UsersTableSkeleton,
} from "@/components/dashboard/admin/users";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import { getSessionFormServer } from "@/lib/getSessionFormServer";
import type { AdminUserDocument } from "@/types";

async function getUsers(): Promise<AdminUserDocument["data"]> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/users`;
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

export default function AdminUsersRoute() {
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
      <Suspense fallback={<UsersTableSkeleton />}>
        <UsersTable getUsers={getUsers} />
      </Suspense>
    </div>
  );
}
