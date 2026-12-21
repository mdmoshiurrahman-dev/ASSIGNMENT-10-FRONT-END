import type { AdminUser } from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const USER_ROLE_OPTIONS: Option<AdminUser["role"]>[] = [
  { value: "buyer", label: "Buyer" },
  { value: "seller", label: "Seller" },
  { value: "admin", label: "Admin" },
];

export const USER_STATUS_OPTIONS: Option<AdminUser["status"]>[] = [
  { value: "active", label: "Active" },
  { value: "blocked", label: "Blocked" },
];

export const ROLE_FILTER_OPTIONS: Option<string>[] = [
  { value: "all", label: "All roles" },
  ...USER_ROLE_OPTIONS,
];

export const STATUS_FILTER_OPTIONS: Option<string>[] = [
  { value: "all", label: "All statuses" },
  ...USER_STATUS_OPTIONS,
];

export const USER_TABLE_COLUMNS = [
  { label: "User", className: "px-4" },
  { label: "Role", className: "px-4" },
  { label: "Status", className: "px-4" },
  { label: "Actions", className: "px-4 text-right" },
];

export function formatLabel(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "U";
}
