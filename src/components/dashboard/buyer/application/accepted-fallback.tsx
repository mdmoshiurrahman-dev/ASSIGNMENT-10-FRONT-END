import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";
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
              Your application was approved by an Admin.
            </CardDescription>
          </div>
          <SellerApplicationStatusBadge status="approved" />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="rounded-lg border border-[#059669]/20 bg-[#ECFDF5] px-3 py-2.5 text-sm text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/30 dark:text-[#34D399]">
          You are a Seller now. Open the Seller dashboard to start selling.
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">Store Name</dt>
            <dd className="text-sm font-medium">{application.storeName}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">Contact Email</dt>
            <dd className="text-sm font-medium break-all">
              {application.contactEmail || "Not provided"}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">Social Links</dt>
            <dd className="flex flex-col gap-0.5 text-sm font-medium break-all">
              {application.socialLinks.length > 0
                ? application.socialLinks.map((link) => (
                    <span key={link}>{link}</span>
                  ))
                : "Not provided"}
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:col-span-2">
            <dt className="text-xs text-muted-foreground">Store Description</dt>
            <dd className="text-sm whitespace-pre-line">
              {application.storeDescription}
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              What You Plan to Sell
            </dt>
            <dd className="text-sm whitespace-pre-line">
              {application.plannedProducts || "Not provided"}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-muted-foreground">Reviewed At</dt>
            <dd className="text-sm font-medium">
              {formatDateTime(application.reviewedAt)}
            </dd>
          </div>
        </dl>

        <Link
          href="/dashboard/seller"
          className={buttonVariants({ className: "h-10 w-fit" })}
        >
          Go to Seller Dashboard
        </Link>
      </CardContent>
    </Card>
  );
}
