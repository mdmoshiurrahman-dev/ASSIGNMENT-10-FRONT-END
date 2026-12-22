import type {
  ApplicationFilterStatus,
  ApplicationStatus,
} from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
};

export const DEFAULT_APPLICATION_STATUS_FILTER: ApplicationFilterStatus =
  "pending";
export const DEFAULT_PAGE = 1;
export const REJECTION_REASON_MAX_LENGTH = 500;

export const APPLICATION_STATUS_OPTIONS: Option<ApplicationStatus>[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export const APPLICATION_STATUS_FILTER_OPTIONS: Option<ApplicationFilterStatus>[] =
  [
    { value: "all", label: "All statuses" },
    ...APPLICATION_STATUS_OPTIONS,
  ];

export const APPLICATION_TABLE_COLUMNS = [
  { label: "Applicant", className: "px-4" },
  { label: "Store", className: "px-4" },
  { label: "Status", className: "px-4" },
  { label: "Submitted", className: "px-4" },
  { label: "Actions", className: "px-4 text-right" },
];

export function parsePage(value: string | null | undefined): number {
  const trimmed = value?.trim() ?? "";

  if (!/^[1-9]\d*$/.test(trimmed)) {
    return DEFAULT_PAGE;
  }

  const page = Number(trimmed);
  return Number.isSafeInteger(page) ? page : DEFAULT_PAGE;
}

export function parseApplicationStatusFilter(
  value: string | null | undefined,
): ApplicationFilterStatus {
  if (
    !value ||
    !APPLICATION_STATUS_FILTER_OPTIONS.some((option) => option.value === value)
  ) {
    return DEFAULT_APPLICATION_STATUS_FILTER;
  }

  return value as ApplicationFilterStatus;
}

export function formatApplicationStatus(status: string): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function getInitials(name: string): string {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "A";
}
