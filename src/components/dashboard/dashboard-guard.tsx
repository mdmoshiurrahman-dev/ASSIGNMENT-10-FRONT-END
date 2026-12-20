"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { DashboardSkeleton } from "./dashboard-skeleton";
import {
  getRoleFromPathname,
  normalizeRole,
  type DashboardRole,
  type DashboardUser,
} from "./sidebar-config";

type DashboardGuardRenderProps = {
  role: DashboardRole;
  user: DashboardUser;
};

export function DashboardGuard({
  children,
}: {
  children: (props: DashboardGuardRenderProps) => ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const user = session?.user as DashboardUser | undefined;
  const role = normalizeRole(user?.role);
  const pathRole = getRoleFromPathname(pathname);
  const isDashboardRoot =
    pathname === "/dashboard" || pathname === "/dashboard/";

  const isWrongRole = Boolean(pathRole && role && pathRole !== role);
  const isAllowed =
    !isPending &&
    Boolean(user) &&
    Boolean(role) &&
    !isDashboardRoot &&
    !isWrongRole;

  useEffect(() => {
    if (isPending) return;
    if (!role) {
      router.replace("/unauthorized");
      return;
    }

    if (isDashboardRoot) {
      router.replace(`/dashboard/${role}`);
      return;
    }

    if (isWrongRole) {
      router.replace("/unauthorized");
    }
  }, [
    isDashboardRoot,
    isPending,
    isWrongRole,
    pathname,
    role,
    router,
    user,
  ]);

  if (!isAllowed || !role || !user) {
    return <DashboardSkeleton />;
  }

  return <>{children({ role, user })}</>;
}
//requireRole