import type {
  SupportTicket,
  SupportTicketStatus,
  SupportTicketTopic,
} from "./types";

export const SUPPORT_TOPIC_OPTIONS: {
  value: SupportTicketTopic;
  label: string;
}[] = [
  { value: "account", label: "Account & sign-in" },
  { value: "payment", label: "Payments & orders" },
  { value: "download", label: "Downloads & files" },
  { value: "selling", label: "Selling & payouts" },
  { value: "reviews", label: "Reviews & moderation" },
  { value: "other", label: "Other" },
];

const NEUTRAL_TOPIC_CLASS = "border-border bg-muted/50 text-foreground";

export const SUPPORT_TOPIC_META: Record<
  SupportTicketTopic,
  { label: string; className: string }
> = {
  account: {
    label: "Account & sign-in",
    className: NEUTRAL_TOPIC_CLASS,
  },
  payment: {
    label: "Payments & orders",
    className: NEUTRAL_TOPIC_CLASS,
  },
  download: {
    label: "Downloads & files",
    className: NEUTRAL_TOPIC_CLASS,
  },
  selling: {
    label: "Selling & payouts",
    className: NEUTRAL_TOPIC_CLASS,
  },
  reviews: {
    label: "Reviews & moderation",
    className: NEUTRAL_TOPIC_CLASS,
  },
  other: {
    label: "Other",
    className: NEUTRAL_TOPIC_CLASS,
  },
};

export const SUPPORT_STATUS_META: Record<
  SupportTicketStatus,
  { label: string; className: string }
> = {
  open: {
    label: "Open",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  resolved: {
    label: "Resolved",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
};

export function formatTicketDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(isoDate));
}

export function formatTicketDateTime(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

export type SupportTicketsQuery = {
  status?: string;
  sort?: string;
  page?: number;
};

export function buildSupportTicketsHref({
  status,
  sort,
  page,
}: SupportTicketsQuery): string {
  const params = new URLSearchParams();

  if (status && status !== "all") {
    params.set("status", status);
  }
  if (sort && sort !== "newest") {
    params.set("sort", sort);
  }
  if (page && page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query
    ? `/dashboard/admin/support-tickets?${query}`
    : "/dashboard/admin/support-tickets";
}

