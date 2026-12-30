import type { Metadata } from "next";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  AdminOverview,
  getDummyAdminOverview,
  parseAdminOverviewPeriod,
  type AdminOverviewPeriod,
  type OrdersOverTimePoint,
  type PaymentHealthPoint,
  type PaymentHealthTotals,
  type UserCompositionItem,
  type UserGrowthPoint,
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

type UsersOverTimeResponse = {
  success: boolean;
  message?: string;
  data?: {
    period: AdminOverviewPeriod;
    points: UserGrowthPoint[];
    totalBuyers: number;
    totalSellers: number;
  };
};

type UserCompositionResponse = {
  success: boolean;
  message?: string;
  data?: {
    buyers: number;
    sellers: number;
  };
};

type PaymentHealthResponse = {
  success: boolean;
  message?: string;
  data?: PaymentHealthTotals & {
    period: AdminOverviewPeriod;
    points: PaymentHealthPoint[];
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

    return json.data;
  } catch (error) {
    console.error("Failed to fetch orders over time:", error);
    return null;
  }
}

async function getUsersOverTime(period: AdminOverviewPeriod) {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/summary/users-over-time?period=${period}`;

  try {
    const token = await getJwtInServer();
    // Cache the users-over-time data for 1 hour.
    const res = await fetch(url, {
      headers: token ? { authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json().catch(() => null)) as
      | UsersOverTimeResponse
      | null;

    if (!json?.success || !Array.isArray(json.data?.points)) {
      return null;
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch users over time:", error);
    return null;
  }
}

async function getUserComposition() {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/summary/user-composition`;

  try {
    const token = await getJwtInServer();
    // Cache the user composition data for 1 hour.
    const res = await fetch(url, {
      headers: token ? { authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json().catch(() => null)) as
      | UserCompositionResponse
      | null;

    if (!json?.success || !json.data) {
      return null;
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch user composition:", error);
    return null;
  }
}

async function getPaymentHealth(period: AdminOverviewPeriod) {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/summary/payment-health?period=${period}`;

  try {
    const token = await getJwtInServer();
    const res = await fetch(url, {
      headers: token ? { authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json().catch(() => null)) as
      | PaymentHealthResponse
      | null;

    if (!json?.success || !Array.isArray(json.data?.points)) {
      return null;
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch payment health:", error);
    return null;
  }
}

function toUserComposition(data: {
  buyers: number;
  sellers: number;
}): UserCompositionItem[] {
  return [
    { role: "Buyers", count: data.buyers, color: "var(--chart-1)" },
    { role: "Sellers", count: data.sellers, color: "var(--chart-2)" },
  ];
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string | string[] }>;
}) {
  const params = await searchParams;
  const period = parseAdminOverviewPeriod(params.period);

  const sampleData = getDummyAdminOverview(period);
  const [ordersOverTime, usersOverTime, userComposition, paymentHealth] =
    await Promise.all([
      getOrdersOverTime(period),
      getUsersOverTime(period),
      getUserComposition(),
      getPaymentHealth(period),
    ]);

  // Keep the sample data for the cards that do not have their own API yet.
  const data = {
    ...sampleData,
    userComposition: userComposition
      ? toUserComposition(userComposition)
      : sampleData.userComposition,
    userGrowth: usersOverTime ? usersOverTime.points : sampleData.userGrowth,
    ...(paymentHealth
      ? {
          paymentHealth: paymentHealth.points,
          paymentTotals: {
            success: paymentHealth.success,
            failed: paymentHealth.failed,
            cancelled: paymentHealth.cancelled,
            total: paymentHealth.total,
            successRate: paymentHealth.successRate,
          },
        }
      : {}),
    ...(ordersOverTime
      ? {
          ordersOverTime: ordersOverTime.points,
          kpis: {
            ...sampleData.kpis,
            paidOrders: ordersOverTime.totalOrders,
            grossRevenue: ordersOverTime.totalRevenue,
            platformFee: Math.round(ordersOverTime.totalRevenue * 0.1),
          },
        }
      : {}),
  };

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
