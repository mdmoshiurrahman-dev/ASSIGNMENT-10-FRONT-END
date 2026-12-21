"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SellerApplicationForm } from "./seller-application-form";
import { SellerApplicationStatusBadge } from "./seller-application-status-badge";

export function NewApplication() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Seller Application</CardTitle>
            <CardDescription>
              Fill in your store details and send the application to an Admin.
            </CardDescription>
          </div>
          <SellerApplicationStatusBadge status="new" />
        </div>
      </CardHeader>

      <CardContent>
        <SellerApplicationForm mode="submit" submitLabel="Submit application" />
      </CardContent>
    </Card>
  );
}
