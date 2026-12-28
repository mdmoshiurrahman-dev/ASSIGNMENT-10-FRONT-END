import { CheckCircle2, Clock3, TriangleAlert } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { SellerProductStatus } from "../types";

type ProductStatusBannerProps = {
  status: SellerProductStatus;
  rejectionReason: string | null;
};

export function ProductStatusBanner({
  status,
  rejectionReason,
}: ProductStatusBannerProps) {
  if (status === "pending") {
    return (
      <Card className="bg-[#FFFBEB] ring-[#D97706]/20 dark:bg-[#78350F]/20">
        <CardContent className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/10 text-[#D97706] dark:text-[#FBBF24]">
            <Clock3 className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-[#92400E] dark:text-[#FBBF24]">
              Under review
            </h2>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              Your product is being reviewed by an Admin. You can still edit it,
              but any edit will reset the product to Pending.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (status === "approved") {
    return (
      <Card className="bg-[#ECFDF5] ring-[#059669]/20 dark:bg-[#064E3B]/20">
        <CardContent className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#059669]/10 text-[#059669] dark:text-[#34D399]">
            <CheckCircle2 className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-[#065F46] dark:text-[#34D399]">
              Approved and live
            </h2>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              Your product is approved and visible on the PixelMart storefront.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-destructive/5 ring-destructive/20">
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
            <TriangleAlert className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-destructive">
              Product rejected
            </h2>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              Admin reviewed your product and requested changes. Update the
              listing and resubmit it for review.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-destructive/20 bg-background/70 px-3 py-2.5">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Admin rejection reason
          </p>
          <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-foreground">
            {rejectionReason?.trim() || "No rejection reason provided."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
