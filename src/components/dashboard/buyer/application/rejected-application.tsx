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

type RejectedApplicationProps = {
  application: SellerApplication;
};

export function RejectedApplication({
  application,
}: RejectedApplicationProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Seller Application</CardTitle>
            <CardDescription>Fix this and submit again.</CardDescription>
          </div>
          <SellerApplicationStatusBadge status="rejected" />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div
          role="alert"
          className="flex flex-col gap-1 rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2.5 text-sm text-destructive dark:bg-destructive/20"
        >
          <p className="font-medium">
            Your Seller application was rejected by an Admin.
          </p>
          <p>
            {application.rejectionReason
              ? `Reason: ${application.rejectionReason}`
              : "No reason was given."}
          </p>
        </div>

        <SellerApplicationForm
          mode="update"
          application={application}
          submitLabel="Submit again"
        />
      </CardContent>
    </Card>
  );
}
