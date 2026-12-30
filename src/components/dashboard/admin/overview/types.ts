export type AdminOverviewPeriod = "7d" | "30d" | "90d" | "all";

export type UserCompositionItem = {
  role: "Buyers" | "Sellers";
  count: number;
  color: string;
};

export type UserGrowthPoint = {
  label: string;
  buyers: number;
  sellers: number;
};

export type OrdersOverTimePoint = {
  label: string;
  orders: number;
  revenue: number;
};

export type PaymentHealthPoint = {
  label: string;
  success: number;
  pending: number;
  failed: number;
  cancelled: number;
};

export type PaymentHealthTotals = {
  success: number;
  pending: number;
  failed: number;
  cancelled: number;
  total: number;
  successRate: number;
};

export type AdminOverviewData = {
  period: AdminOverviewPeriod;
  periodLabel: string;
  comparisonLabel: string;
  kpis: {
    totalBuyers: number;
    totalSellers: number;
    grossRevenue: number;
    previousGrossRevenue: number;
    platformFee: number;
    paidOrders: number;
    previousPaidOrders: number;
    paymentSuccessRate: number;
  };
  userComposition: UserCompositionItem[];
  userGrowth: UserGrowthPoint[];
  ordersOverTime: OrdersOverTimePoint[];
  paymentHealth: PaymentHealthPoint[];
  paymentTotals: PaymentHealthTotals;
};
