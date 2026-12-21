"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SellerApplication } from "@/types";

import { SellerApplicationForm } from "./seller-application-form";
import { SellerApplicationStatusBadge } from "./seller-application-status-badge";

type PendingApplicationProps = {
  application: SellerApplication;
};

export function PendingApplication({ application }: PendingApplicationProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Seller Application</CardTitle>
            <CardDescription>
              An Admin is reviewing your application. You can change the
              details and send them again.
            </CardDescription>
          </div>
          <SellerApplicationStatusBadge status="pending" />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="rounded-lg border border-[#D97706]/20 bg-[#FFFBEB] px-3 py-2.5 text-sm text-[#92400E] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/30 dark:text-[#FBBF24]">
          Your application is under review. If you change the details, the
          application stays pending.
        </div>

        <SellerApplicationForm
          mode="update"
          application={application}
          submitLabel="Update application"
        />
      </CardContent>
    </Card>
  );
}
