import type { AdminUserDocument, AdminUsersMeta } from "@/types";

export type AdminUser = AdminUserDocument["data"][number];

export type AdminUsersResult = {
  users: AdminUser[];
  meta: AdminUsersMeta;
};

export type { AdminUserDetail } from "@/types";
