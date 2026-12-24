import { getInitials } from "@/components/dashboard/admin/users/user-utils";

export const PRODUCT_REJECTION_REASON_MAX_LENGTH = 500;
export const PRODUCT_DELETION_LABEL_MAX_LENGTH = 500;

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function getSellerInitials(name: string): string {
  return getInitials(name || "Seller");
}
