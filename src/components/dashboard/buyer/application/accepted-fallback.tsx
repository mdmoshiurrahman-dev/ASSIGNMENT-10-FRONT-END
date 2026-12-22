import Link from "next/link";
import { TriangleAlert } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SellerApplication } from "@/types";

import { SellerApplicationStatusBadge } from "./seller-application-status-badge";

type AcceptedFallbackProps = {
  application: SellerApplication;
};

export function UserDemotionFallback({ application }: AcceptedFallbackProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Seller Application</CardTitle>
            <CardDescription>
              Your application was approved, but your account is currently a
              Buyer.
            </CardDescription>
          </div>
          <SellerApplicationStatusBadge status="approved" />
        </div>
      </CardHeader>

      <CardContent>
        <div
          role="status"
          className="flex flex-col gap-2 rounded-lg border border-[#D97706]/20 bg-[#FFFBEB] px-3 py-2.5 text-sm text-[#92400E] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/30 dark:text-[#FBBF24]"
        >
          <p className="flex items-center gap-2 font-medium">
            <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
            Your Seller access is not active.
          </p>
          <p>
            Your Seller application for {application.storeName} was approved,
            but your account role is currently Buyer. Seller tools are not
            available for your account.
          </p>
          <p>
            If you believe this is a mistake, please{" "}
            <Link
              href="/support"
              className="font-medium underline underline-offset-4"
            >
              contact support
            </Link>
            .
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
