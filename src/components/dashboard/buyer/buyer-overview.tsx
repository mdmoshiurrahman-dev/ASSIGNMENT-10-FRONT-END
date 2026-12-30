import Link from "next/link";
import { ArrowRight, Calendar, CreditCard, ShoppingBag } from "lucide-react";

import { MyPurchasesTable } from "@/components/dashboard/shared/my-purchases/my-purchases-table";
import { formatPurchaseAmount } from "@/components/dashboard/shared/my-purchases/purchase-utils";
import type { PurchaseItem } from "@/components/dashboard/shared/my-purchases/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type BuyerOverviewProps = {
  totalPurchases: number;
  totalSpent: number;
  lastPurchaseDate: string | null;
  recentPurchases: PurchaseItem[];
  title?: string;
  purchasesBasePath?: string;
};

export function BuyerOverview({
  totalPurchases,
  totalSpent,
  lastPurchaseDate,
  recentPurchases,
  title = "Buyer Overview",
  purchasesBasePath = "/dashboard/buyer/purchases",
}: BuyerOverviewProps) {
  return (
    <div className="space-y-8 p-4 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your spending and jump back into your recent purchases.
          </p>
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/explore" />}
          className="w-fit gap-1.5"
        >
          <span>Browse Products</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Purchases
            </CardTitle>
            <ShoppingBag
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalPurchases}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Spent
            </CardTitle>
            <CreditCard
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatPurchaseAmount(totalSpent)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Last Purchase
            </CardTitle>
            <Calendar
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {lastPurchaseDate ?? "No purchases yet"}
            </p>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Recent Purchases</h2>
            <p className="text-sm text-muted-foreground">
              Your last {recentPurchases.length} completed orders
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href={purchasesBasePath} />}
            className="gap-1.5"
          >
            <span>View all</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <MyPurchasesTable
          purchases={recentPurchases}
          basePath={purchasesBasePath}
        />
      </section>
    </div>
  );
}
