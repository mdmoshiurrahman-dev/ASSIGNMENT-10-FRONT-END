import type { AdminOrderDetail } from "./types";

function getGatewayName(order: AdminOrderDetail): string {
  return order.payment?.gateway ?? "the payment gateway";
}

export function getOrderPaymentSummary(order: AdminOrderDetail): string {
  const gateway = getGatewayName(order);

  switch (order.paymentStatus) {
    case "Paid":
      return `Paid via ${gateway}`;
    case "Pending":
      return "Awaiting payment confirmation";
    case "Failed":
      return "Payment could not be completed";
    case "Cancelled":
      return "Order cancelled before payment";
    default:
      return "Payment status unavailable";
  }
}
