export type OverviewPeriod = "7d" | "30d" | "90d" | "all";

export type SalesTrendPoint = {
  label: string;
  current: number;
  previous: number;
};

export type SellerSalesTrendSummary = {
  period: OverviewPeriod;
  unit: "day" | "week" | "month";
  total: number;
  previousTotal: number;
  points: SalesTrendPoint[];
};

export type SalesTrendFetchResult =
  | { status: "ok"; data: SellerSalesTrendSummary }
  | { status: "error"; message: string };

export type EarningsPoint = {
  label: string;
  net: number;
  commission: number;
};

export type SellerEarningsSummary = {
  period: OverviewPeriod;
  unit: "day" | "week" | "month";
  totalNet: number;
  totalCommission: number;
  points: EarningsPoint[];
};

export type EarningsFetchResult =
  | { status: "ok"; data: SellerEarningsSummary }
  | { status: "error"; message: string };

export type TopProduct = {
  name: string;
  unitsSold: number;
};

export type SellerOverviewData = {
  periodLabel: string;
  comparisonLabel: string;
  totalSales: number;
  previousSales: number;
  averageRating: number;
  totalReviews: number;
  salesTrend: SalesTrendPoint[];
  topProducts: TopProduct[];
};
