import { format } from "date-fns";

const DATE_TIME_FORMAT = "MMM d, yyyy, h:mm a";

export function formatDateTime(value: string | Date | null | undefined): string {
  if (!value) {
    return "Not provided";
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not provided";
  }

  return format(date, DATE_TIME_FORMAT);
}
