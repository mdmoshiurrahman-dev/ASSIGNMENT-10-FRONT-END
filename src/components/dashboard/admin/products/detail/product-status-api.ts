import { ENVIRONMENTVARIABLES } from "@/app/env";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

export type ProductModerationStatus = "approved" | "rejected";

export type UpdateProductStatusResult =
  | { success: true; message: string }
  | { success: false; message: string };

type UpdateProductStatusResponse = {
  success?: boolean;
  message?: string;
};

export async function updateProductStatus(
  productId: string,
  status: ProductModerationStatus,
  rejectionReason?: string,
): Promise<UpdateProductStatusResult> {
  const token = await getJwtTokenInClient();

  if (!token) {
    return {
      success: false,
      message: "Your session has expired. Please sign in again.",
    };
  }

  const res = await fetcher(
    `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/products/${encodeURIComponent(productId)}/status`,
    token,
    "PATCH",
    status === "rejected" ? { status, rejectionReason } : { status },
  );

  const data = (await res.json().catch(() => null)) as
    | UpdateProductStatusResponse
    | null;

  if (!res.ok || !data?.success) {
    return {
      success: false,
      message:
        data?.message ||
        (status === "rejected"
          ? "Failed to reject product."
          : "Failed to approve product."),
    };
  }

  return {
    success: true,
    message: data.message || "Product status updated successfully.",
  };
}

export async function deleteProduct(
  productId: string,
  deletionLabel: string,
): Promise<UpdateProductStatusResult> {
  const token = await getJwtTokenInClient();

  if (!token) {
    return {
      success: false,
      message: "Your session has expired. Please sign in again.",
    };
  }

  const res = await fetcher(
    `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/products/${encodeURIComponent(productId)}`,
    token,
    "DELETE",
    { deletionLabel },
  );

  const data = (await res.json().catch(() => null)) as
    | UpdateProductStatusResponse
    | null;

  if (!res.ok || !data?.success) {
    return {
      success: false,
      message: data?.message || "Failed to delete product.",
    };
  }

  return {
    success: true,
    message: data.message || "Product deleted successfully.",
  };
}
