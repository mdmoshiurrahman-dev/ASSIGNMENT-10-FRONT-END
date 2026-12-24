export type ProductMockAction = "approve" | "reject" | "delete";

// UI-only stage: replace this with the real Admin product action request.
export async function simulateProductAction(
  productId: string,
  action: ProductMockAction,
  rejectionReason?: string,
) {
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  return {
    success: true as const,
    productId,
    action,
    rejectionReason: rejectionReason ?? null,
  };
}
