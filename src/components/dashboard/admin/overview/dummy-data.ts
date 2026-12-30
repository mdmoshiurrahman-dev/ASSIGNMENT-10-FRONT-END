import { getComparisonLabel, getPeriodLabel } from "./overview-utils";
import type {
  AdminOverviewData,
  AdminOverviewPeriod,
  OrdersOverTimePoint,
  PaymentHealthPoint,
  UserGrowthPoint,
} from "./types";

type PeriodSeed = {
  totalBuyers: number;
  totalSellers: number;
  previousGrossRevenue: number;
  previousPaidOrders: number;
  userGrowth: UserGrowthPoint[];
  ordersOverTime: OrdersOverTimePoint[];
  paymentHealth: PaymentHealthPoint[];
};

const DUMMY_SEEDS: Record<AdminOverviewPeriod, PeriodSeed> = {
  "7d": {
    totalBuyers: 148,
    totalSellers: 36,
    previousGrossRevenue: 41200,
    previousPaidOrders: 48,
    userGrowth: [
      { label: "Mon", buyers: 12, sellers: 2 },
      { label: "Tue", buyers: 15, sellers: 4 },
      { label: "Wed", buyers: 11, sellers: 1 },
      { label: "Thu", buyers: 19, sellers: 3 },
      { label: "Fri", buyers: 24, sellers: 5 },
      { label: "Sat", buyers: 28, sellers: 4 },
      { label: "Sun", buyers: 21, sellers: 3 },
    ],
    ordersOverTime: [
      { label: "Mon", orders: 6, revenue: 5200 },
      { label: "Tue", orders: 8, revenue: 7400 },
      { label: "Wed", orders: 5, revenue: 4300 },
      { label: "Thu", orders: 9, revenue: 8100 },
      { label: "Fri", orders: 12, revenue: 10900 },
      { label: "Sat", orders: 10, revenue: 9400 },
      { label: "Sun", orders: 7, revenue: 6500 },
    ],
    paymentHealth: [
      { label: "Mon", success: 6, pending: 1, failed: 1, cancelled: 0 },
      { label: "Tue", success: 8, pending: 2, failed: 0, cancelled: 1 },
      { label: "Wed", success: 5, pending: 1, failed: 1, cancelled: 1 },
      { label: "Thu", success: 9, pending: 1, failed: 1, cancelled: 0 },
      { label: "Fri", success: 12, pending: 2, failed: 1, cancelled: 1 },
      { label: "Sat", success: 10, pending: 1, failed: 0, cancelled: 1 },
      { label: "Sun", success: 7, pending: 1, failed: 1, cancelled: 0 },
    ],
  },
  "30d": {
    totalBuyers: 642,
    totalSellers: 158,
    previousGrossRevenue: 158400,
    previousPaidOrders: 184,
    userGrowth: [
      { label: "Wk 1", buyers: 74, sellers: 18 },
      { label: "Wk 2", buyers: 89, sellers: 21 },
      { label: "Wk 3", buyers: 102, sellers: 26 },
      { label: "Wk 4", buyers: 118, sellers: 30 },
    ],
    ordersOverTime: [
      { label: "Wk 1", orders: 42, revenue: 36800 },
      { label: "Wk 2", orders: 54, revenue: 46200 },
      { label: "Wk 3", orders: 49, revenue: 43900 },
      { label: "Wk 4", orders: 67, revenue: 59400 },
    ],
    paymentHealth: [
      { label: "Wk 1", success: 42, pending: 6, failed: 4, cancelled: 3 },
      { label: "Wk 2", success: 54, pending: 7, failed: 5, cancelled: 2 },
      { label: "Wk 3", success: 49, pending: 5, failed: 3, cancelled: 4 },
      { label: "Wk 4", success: 67, pending: 8, failed: 4, cancelled: 3 },
    ],
  },
  "90d": {
    totalBuyers: 1284,
    totalSellers: 316,
    previousGrossRevenue: 412000,
    previousPaidOrders: 472,
    userGrowth: [
      { label: "Oct", buyers: 186, sellers: 42 },
      { label: "Nov", buyers: 224, sellers: 58 },
      { label: "Dec", buyers: 268, sellers: 64 },
    ],
    ordersOverTime: [
      { label: "Oct", orders: 148, revenue: 132000 },
      { label: "Nov", orders: 189, revenue: 169500 },
      { label: "Dec", orders: 226, revenue: 204800 },
    ],
    paymentHealth: [
      { label: "Oct", success: 148, pending: 19, failed: 12, cancelled: 9 },
      { label: "Nov", success: 189, pending: 21, failed: 14, cancelled: 11 },
      { label: "Dec", success: 226, pending: 24, failed: 11, cancelled: 13 },
    ],
  },
  all: {
    totalBuyers: 2140,
    totalSellers: 520,
    previousGrossRevenue: 0,
    previousPaidOrders: 0,
    userGrowth: [
      { label: "Jul", buyers: 120, sellers: 28 },
      { label: "Aug", buyers: 168, sellers: 39 },
      { label: "Sep", buyers: 214, sellers: 52 },
      { label: "Oct", buyers: 256, sellers: 61 },
      { label: "Nov", buyers: 310, sellers: 74 },
      { label: "Dec", buyers: 368, sellers: 86 },
    ],
    ordersOverTime: [
      { label: "Jul", orders: 68, revenue: 58400 },
      { label: "Aug", orders: 94, revenue: 81200 },
      { label: "Sep", orders: 118, revenue: 104600 },
      { label: "Oct", orders: 148, revenue: 132000 },
      { label: "Nov", orders: 189, revenue: 169500 },
      { label: "Dec", orders: 226, revenue: 204800 },
    ],
    paymentHealth: [
      { label: "Jul", success: 68, pending: 9, failed: 7, cancelled: 6 },
      { label: "Aug", success: 94, pending: 11, failed: 8, cancelled: 7 },
      { label: "Sep", success: 118, pending: 15, failed: 10, cancelled: 8 },
      { label: "Oct", success: 148, pending: 19, failed: 12, cancelled: 9 },
      { label: "Nov", success: 189, pending: 21, failed: 14, cancelled: 11 },
      { label: "Dec", success: 226, pending: 24, failed: 11, cancelled: 13 },
    ],
  },
};

export function getDummyAdminOverview(
  period: AdminOverviewPeriod,
): AdminOverviewData {
  const seed = DUMMY_SEEDS[period];

  const paidOrders = seed.ordersOverTime.reduce(
    (sum, item) => sum + item.orders,
    0,
  );
  const grossRevenue = seed.ordersOverTime.reduce(
    (sum, item) => sum + item.revenue,
    0,
  );
  const platformFee = Math.round(grossRevenue * 0.1);

  const paymentTotals = seed.paymentHealth.reduce(
    (acc, item) => {
      acc.success += item.success;
      acc.pending += item.pending;
      acc.failed += item.failed;
      acc.cancelled += item.cancelled;
      return acc;
    },
    { success: 0, pending: 0, failed: 0, cancelled: 0 },
  );

  const totalPayments =
    paymentTotals.success +
    paymentTotals.pending +
    paymentTotals.failed +
    paymentTotals.cancelled;
  const successRate =
    totalPayments > 0
      ? Number(((paymentTotals.success / totalPayments) * 100).toFixed(1))
      : 0;

  return {
    period,
    periodLabel: getPeriodLabel(period),
    comparisonLabel: getComparisonLabel(period),
    kpis: {
      totalBuyers: seed.totalBuyers,
      totalSellers: seed.totalSellers,
      grossRevenue,
      previousGrossRevenue: seed.previousGrossRevenue,
      platformFee,
      paidOrders,
      previousPaidOrders: seed.previousPaidOrders,
      paymentSuccessRate: successRate,
    },
    // Buyers & Sellers only — Admin is intentionally excluded.
    userComposition: [
      {
        role: "Buyers",
        count: seed.totalBuyers,
        color: "var(--chart-1)",
      },
      {
        role: "Sellers",
        count: seed.totalSellers,
        color: "var(--chart-2)",
      },
    ],
    userGrowth: seed.userGrowth,
    ordersOverTime: seed.ordersOverTime,
    paymentHealth: seed.paymentHealth,
    paymentTotals: {
      ...paymentTotals,
      total: totalPayments,
      successRate,
    },
  };
}
