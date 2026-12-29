"use client";

import { Loader2, ShieldAlert, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";

export type SellerVerificationStatus =
  | "none"
  | "pending"
  | "approved"
  | "rejected";

const statusStyles: Record<SellerVerificationStatus, string> = {
  none: "border-border bg-muted text-muted-foreground",
  pending:
    "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]",
  approved:
    "border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]",
  rejected:
    "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
};

const statusLabels: Record<SellerVerificationStatus, string> = {
  none: "Not submitted",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

type SellerVerificationCardProps = {
  status: SellerVerificationStatus;
  details: string;
  verifiedAt?: string | null;
  isSubmitting?: boolean;
  onDetailsChange: (value: string) => void;
  onSubmit: () => void;
};

export function SellerVerificationCard({
  status,
  details,
  verifiedAt,
  isSubmitting = false,
  onDetailsChange,
  onSubmit,
}: SellerVerificationCardProps) {
  const canSubmit = status !== "approved" && status !== "pending";

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Card className="border-border/80">
        <CardHeader>
          <CardTitle>Seller Verification</CardTitle>
          <CardDescription>
            Submit your store details so an Admin can review and approve your
            store.
          </CardDescription>

          <CardAction>
            <Badge
              variant="outline"
              className={cn(
                "h-6 px-2.5 text-xs font-medium",
                statusStyles[status],
              )}
            >
              {statusLabels[status]}
            </Badge>
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {status === "approved" ? (
            <div className="flex items-start gap-3 rounded-xl border border-[#059669]/20 bg-[#ECFDF5] p-3.5 text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]">
              <ShieldCheck
                className="mt-0.5 size-4.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-sm font-medium">Your store is approved</p>
                <p className="text-xs leading-relaxed opacity-90">
                  Admin approved your store details. To change your store
                  information, send an edit request in Store Information.
                </p>
                {verifiedAt ? (
                  <p className="text-xs opacity-80">
                    Approved on {formatDateTime(verifiedAt)}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          {status === "pending" ? (
            <div className="flex items-start gap-3 rounded-xl border border-[#D97706]/20 bg-[#FFFBEB] p-3.5 text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]">
              <ShieldAlert
                className="mt-0.5 size-4.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">
                  Verification is under review
                </p>
                <p className="text-xs leading-relaxed opacity-90">
                  An Admin will review your submitted details soon. You cannot
                  submit again while it is pending.
                </p>
              </div>
            </div>
          ) : null}

          {status === "rejected" ? (
            <div className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-destructive">
              <ShieldAlert
                className="mt-0.5 size-4.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Verification rejected</p>
                <p className="text-xs leading-relaxed opacity-90">
                  Update your details and submit again for another review.
                </p>
              </div>
            </div>
          ) : null}

          {canSubmit ? (
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="seller-verification-details">
                  Verification Details
                </FieldLabel>
                <Textarea
                  id="seller-verification-details"
                  value={details}
                  onChange={(event) => onDetailsChange(event.target.value)}
                  placeholder="Share details about your store, experience, and products to help us verify your account."
                  rows={4}
                  disabled={isSubmitting}
                  required
                />
                <FieldDescription>
                  This information is only visible to Admins reviewing your
                  request.
                </FieldDescription>
              </Field>
            </FieldGroup>
          ) : null}
        </CardContent>

        {canSubmit ? (
          <CardFooter className="justify-end border-t border-border/60 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 px-4"
            >
              {isSubmitting ? (
                <Loader2
                  className="animate-spin"
                  data-icon="inline-start"
                  aria-hidden="true"
                />
              ) : null}
              {isSubmitting
                ? "Submitting..."
                : status === "rejected"
                  ? "Resubmit Verification"
                  : "Submit Verification"}
            </Button>
          </CardFooter>
        ) : null}
      </Card>
    </form>
  );
}
