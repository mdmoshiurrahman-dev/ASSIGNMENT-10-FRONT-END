import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  OrderDetail,
  type AdminOrderDetail,
  type AdminOrderDetailResponse,
} from "@/components/dashboard/admin/orders/detail";
import { BackButton } from "@/components/dashboard/admin/users/back-to-users-button";
import { Card, CardContent } from "@/components/ui/card";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

export const metadata: Metadata = {
  title: "Order Details | PixelMart",
  description: "Review a customer order and its payment details on PixelMart.",
};

type OrderDetailResult =
  | { status: "ok"; order: AdminOrderDetail }
  | { status: "not-found" }
  | { status: "error" };

async function getOrderDetail(orderId: string): Promise<OrderDetailResult> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/orders/${encodeURIComponent(orderId)}`;

  try {
    const token = await getJwtInServer();
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    if (!res.ok) {
      return { status: "error" };
    }

    const json = (await res.json().catch(() => null)) as
      | AdminOrderDetailResponse
      | null;

    if (!json?.success || !json.data) {
      return { status: "error" };
    }

    return { status: "ok", order: json.data };
  } catch (error) {
    console.error("Failed to fetch admin order details:", error);
    return { status: "error" };
  }
}

type AdminOrderDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminOrderDetailsPage({
  params,
}: AdminOrderDetailsPageProps) {
  const { id } = await params;
  const result = await getOrderDetail(id.trim());

  if (result.status === "not-found") {
    return (
      <OrderDetailError
        title="Order not found"
        message="This order does not exist or the link is not valid."
      />
    );
  }

  if (result.status === "error") {
    return (
      <OrderDetailError
        title="Could not load order"
        message="Something went wrong while loading this order. Please try again."
      />
    );
  }

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="/dashboard/admin/orders" />
      <OrderDetail order={result.order} />
    </div>
  );
}

function OrderDetailError({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="/dashboard/admin/orders" />

      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
          <AlertCircle
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <h1 className="text-lg font-semibold">{title}</h1>
          <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}
