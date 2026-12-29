import type { OverviewPeriod, SellerOverviewData, TopProduct } from "./types";

/**
 * Sample data only. Replace this module with the real
 * `GET /api/v1/seller/overview?period=...` response later.
 */

const PLATFORM_FEE_RATE = 0.1;

const AVERAGE_RATING = 4.6;
const TOTAL_REVIEWS = 128;

type PeriodDummy = {
  periodLabel: string;
  comparisonLabel: string;
  sales: { label: string; current: number; previous: number }[];
  topProducts: TopProduct[];
};

const DUMMY_BY_PERIOD: Record<OverviewPeriod, PeriodDummy> = {
  "7d": {
    periodLabel: "Last 7 days",
    comparisonLabel: "vs previous 7 days",
    sales: [
      { label: "Mon", current: 1500, previous: 1200 },
      { label: "Tue", current: 1750, previous: 1400 },
      { label: "Wed", current: 1600, previous: 1300 },
      { label: "Thu", current: 2100, previous: 1650 },
      { label: "Fri", current: 2400, previous: 1900 },
      { label: "Sat", current: 2750, previous: 2200 },
      { label: "Sun", current: 2600, previous: 2050 },
    ],
    topProducts: [
      { name: "Phone case", unitsSold: 58 },
      { name: "USB-C cable", unitsSold: 47 },
      { name: "Desk lamp", unitsSold: 33 },
      { name: "Notebook", unitsSold: 24 },
      { name: "Ceramic mug", unitsSold: 18 },
    ],
  },
  "30d": {
    periodLabel: "Last 30 days",
    comparisonLabel: "vs previous 30 days",
    sales: [
      { label: "Week 1", current: 4200, previous: 3600 },
      { label: "Week 2", current: 4700, previous: 3900 },
      { label: "Week 3", current: 5100, previous: 4300 },
      { label: "Week 4", current: 5600, previous: 4700 },
      { label: "Week 5", current: 6300, previous: 5200 },
    ],
    topProducts: [
      { name: "Phone case", unitsSold: 265 },
      { name: "USB-C cable", unitsSold: 212 },
      { name: "Desk lamp", unitsSold: 148 },
      { name: "Notebook", unitsSold: 107 },
      { name: "Ceramic mug", unitsSold: 82 },
    ],
  },
  "90d": {
    periodLabel: "Last 90 days",
    comparisonLabel: "vs previous 90 days",
    sales: [
      { label: "Oct 1", current: 10200, previous: 8900 },
      { label: "Oct 16", current: 11800, previous: 9800 },
      { label: "Nov 1", current: 12400, previous: 10500 },
      { label: "Nov 16", current: 13100, previous: 11200 },
      { label: "Dec 1", current: 13900, previous: 11800 },
      { label: "Dec 16", current: 12500, previous: 12000 },
    ],
    topProducts: [
      { name: "Phone case", unitsSold: 720 },
      { name: "USB-C cable", unitsSold: 590 },
      { name: "Desk lamp", unitsSold: 410 },
      { name: "Notebook", unitsSold: 295 },
      { name: "Ceramic mug", unitsSold: 230 },
    ],
  },
  all: {
    periodLabel: "All time",
    comparisonLabel: "vs previous 6 months",
    sales: [
      { label: "Jul", current: 18200, previous: 15100 },
      { label: "Aug", current: 19600, previous: 16400 },
      { label: "Sep", current: 21400, previous: 17800 },
      { label: "Oct", current: 22800, previous: 18900 },
      { label: "Nov", current: 24600, previous: 20200 },
      { label: "Dec", current: 25900, previous: 21600 },
    ],
    topProducts: [
      { name: "Phone case", unitsSold: 2140 },
      { name: "USB-C cable", unitsSold: 1780 },
      { name: "Desk lamp", unitsSold: 1250 },
      { name: "Notebook", unitsSold: 890 },
      { name: "Ceramic mug", unitsSold: 680 },
    ],
  },
};

export function getDummySellerOverview(
  period: OverviewPeriod,
): SellerOverviewData {
  const dummy = DUMMY_BY_PERIOD[period];

  const totalSales = dummy.sales.reduce((sum, point) => sum + point.current, 0);
  const previousSales = dummy.sales.reduce(
    (sum, point) => sum + point.previous,
    0,
  );

  return {
    periodLabel: dummy.periodLabel,
    comparisonLabel: dummy.comparisonLabel,
    totalSales,
    previousSales,
    netEarnings: Math.round(totalSales * (1 - PLATFORM_FEE_RATE)),
    averageRating: AVERAGE_RATING,
    totalReviews: TOTAL_REVIEWS,
    salesTrend: dummy.sales,
    earnings: dummy.sales.map((point) => ({
      label: point.label,
      net: Math.round(point.current * (1 - PLATFORM_FEE_RATE)),
      commission: Math.round(point.current * PLATFORM_FEE_RATE),
    })),
    topProducts: dummy.topProducts,
  };
}
