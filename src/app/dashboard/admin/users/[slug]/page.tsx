import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  AdminActionsCard,
  BackToUsersButton,
  SellerInfoCard,
  UserCommonInfo,
  UserDetailError,
  UserDetailHeader,
} from "@/components/dashboard/admin/users";
import { BackButton } from "@/components/dashboard/admin/users/back-to-users-button";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import type { AdminUserDetail, AdminUserDetailResponse } from "@/types";

type UserDetailResult =
  | { status: "ok"; user: AdminUserDetail }
  | { status: "not-found" }
  | { status: "error" };

async function getUserDetail(slug: string): Promise<UserDetailResult> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/users/${encodeURIComponent(slug)}`;
  const token = await getJwtInServer();

  try {
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    if (!res.ok) {
      return { status: "error" };
    }

    const json = (await res.json()) as AdminUserDetailResponse;

    if (!json.success || !json.data) {
      return { status: "error" };
    }

    return { status: "ok", user: json.data };
  } catch (error) {
    console.error("Failed to fetch admin user details:", error);
    return { status: "error" };
  }
}

type AdminUserDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AdminUserDetailsPage({
  params,
}: AdminUserDetailsPageProps) {
  const { slug } = await params;
  const result = await getUserDetail(slug);

  if (result.status === "not-found") {
    return (
      <UserDetailError
        title="User not found"
        message="This user does not exist or the link is not valid."
      />
    );
  }

  if (result.status === "error") {
    return (
      <UserDetailError
        title="Could not load user"
        message="Something went wrong while loading this user. Please try again."
      />
    );
  }

  const { user } = result;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="/dashboard/admin/users" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto_auto]">
        <UserDetailHeader
          user={user}
          className="lg:col-start-1 lg:row-start-1"
        />

        <AdminActionsCard
          user={user}
          className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start"
        />

        <UserCommonInfo
          user={user}
          className="lg:col-start-1 lg:row-start-2"
        />

        {user.role === "seller" ? (
          <SellerInfoCard
            user={user}
            className="lg:col-start-1 lg:row-start-3"
          />
        ) : null}
      </div>
    </div>
  );
}
