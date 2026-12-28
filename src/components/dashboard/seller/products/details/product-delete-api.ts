import { ENVIRONMENTVARIABLES } from "@/app/env";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

import type { DeleteSellerProductResponse } from "./types";

export type DeleteSellerProductResult =
  | {
      success: true;
      message: string;
      mode: "soft" | "hard";
    }
  | {
      success: false;
      message: string;
    };

export async function deleteSellerProduct(
  productId: string,
): Promise<DeleteSellerProductResult> {
  const token = await getJwtTokenInClient();

  if (!token) {
    return {
      success: false,
      message: "Your session has expired. Please sign in again.",
    };
  }

  const res = await fetcher(
    `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products/delete`,
    token,
    "DELETE",
    { productId },
  );

  const data = (await res.json().catch(() => null)) as
    | DeleteSellerProductResponse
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
    mode: data.data?.mode === "hard" ? "hard" : "soft",
  };
}
