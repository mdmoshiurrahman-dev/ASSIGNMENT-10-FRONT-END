import type { Metadata } from "next";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  AdminOverview,
  getDummyAdminOverview,
  parseAdminOverviewPeriod,
  type AdminOverviewPeriod,
  type OrdersOverTimePoint,
} from "@/components/dashboard/admin/overview";
import { getJwtInServer } from "@/lib/getJwtInServer";

export const metadata: Metadata = {
  title: "Admin Overview | PixelMart",
  description:
    "Monitor user composition, growth, orders, and payment health across PixelMart.",
};

type OrdersOverTimeResponse = {
  success: boolean;
  message?: string;
  data?: {
    period: AdminOverviewPeriod;
    points: OrdersOverTimePoint[];
    totalOrders: number;
    totalRevenue: number;
  };
};

async function getOrdersOverTime(period: AdminOverviewPeriod) {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/summary/orders-over-time?period=${period}`;

  try {
    const token = await getJwtInServer();
    // Cache the orders-over-time data for 1 hour.
    const res = await fetch(url, {
      headers: token ? { authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json().catch(() => null)) as
      | OrdersOverTimeResponse
      | null;

    if (!json?.success || !Array.isArray(json.data?.points)) {
      return null;
    }
   console.log(json.data);
    return json.data;
  } catch (error) {
    console.error("Failed to fetch orders over time:", error);
    return null;
  }
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string | string[] }>;
}) {
  const params = await searchParams;
  const period = parseAdminOverviewPeriod(params.period);

  const sampleData = getDummyAdminOverview(period);
  const ordersOverTime = await getOrdersOverTime(period);

  // Keep the sample data for the other cards until they have their own API.
  const data = ordersOverTime
    ? {
        ...sampleData,
        ordersOverTime: ordersOverTime.points,
        kpis: {
          ...sampleData.kpis,
          paidOrders: ordersOverTime.totalOrders,
          grossRevenue: ordersOverTime.totalRevenue,
          platformFee: Math.round(ordersOverTime.totalRevenue * 0.1),
        },
      }
    : sampleData;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Monitor user growth, order volume, and payment health across the
          platform.
        </p>
      </header>

      <AdminOverview period={period} data={data} />
    </div>
  );
}
