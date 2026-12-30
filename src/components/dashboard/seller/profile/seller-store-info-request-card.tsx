import { CheckCheck, Clock, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";

import { SellerStoreInfoCancelButton } from "./seller-store-info-cancel-button";

export type SellerStoreInfoRequest = {
  _id: string;
  sellerId: string;
  status: "pending" | "approved" | "rejected";
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  storeName?: string;
  storeDescription?: string;
  contactEmail?: string;
  plannedProducts?: string;
  socialLinks?: string[];
  image?: string;
};

type SellerStoreInfoRequestCardProps = {
  storeInfo: SellerStoreInfoRequest | null;
};

function RequestField({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-1 rounded-xl border border-border/60 bg-muted/25 p-3.5 ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="text-sm font-medium break-words text-foreground">
        {children}
      </dd>
    </div>
  );
}

function RequestImage({ src, name }: { src: string; name?: string }) {
  const initials = (name ?? "ST").trim().slice(0, 2).toUpperCase();

  return (
    <Avatar className="size-12 rounded-lg">
      <AvatarImage src={src} alt={name ?? "Store image"} />
      <AvatarFallback className="rounded-lg bg-primary/10 text-sm font-semibold text-primary">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

export function SellerStoreInfoRequestCard({
  storeInfo,
}: SellerStoreInfoRequestCardProps) {
  if (!storeInfo || storeInfo.status === "approved") return null;

  if (storeInfo.status === "rejected") {
    return (
      <Card className="border-destructive/30">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TriangleAlert
                className="size-4 text-destructive"
                aria-hidden="true"
              />
              <CardTitle>Store Update Rejected</CardTitle>
            </div>
            <Badge
              variant="outline"
              className="h-6 border-destructive/20 bg-destructive/10 px-2.5 text-xs font-medium text-destructive dark:bg-destructive/20"
            >
              Rejected
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-3.5">
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full bg-destructive"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium tracking-wide text-destructive uppercase">
                Rejection Reason
              </p>
              <p className="mt-1 text-sm text-foreground">
                {storeInfo.rejectionReason || "No rejection reason provided."}
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
              <CheckCheck className="size-3.5" aria-hidden="true" />
              Read
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-[#D97706]/30">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-[#D97706]" aria-hidden="true" />
            <CardTitle>Store Update Pending</CardTitle>
          </div>
          <Badge
            variant="outline"
            className="h-6 border-[#D97706]/20 bg-[#FFFBEB] px-2.5 text-xs font-medium text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]"
          >
            Pending
          </Badge>
        </div>
        <CardDescription>
          Your store information changes are waiting for admin approval.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <dl className="grid gap-3 sm:grid-cols-2">
          {storeInfo.image ? (
            <RequestField label="Store Image">
              <RequestImage src={storeInfo.image} name={storeInfo.storeName} />
            </RequestField>
          ) : null}

          {storeInfo.storeName ? (
            <RequestField label="Store Name">
              {storeInfo.storeName}
            </RequestField>
          ) : null}

          {storeInfo.contactEmail ? (
            <RequestField label="Contact Email">
              {storeInfo.contactEmail}
            </RequestField>
          ) : null}

          {storeInfo.storeDescription ? (
            <RequestField label="Store Description" wide>
              {storeInfo.storeDescription}
            </RequestField>
          ) : null}

          {storeInfo.plannedProducts ? (
            <RequestField label="Planned Products" wide>
              {storeInfo.plannedProducts}
            </RequestField>
          ) : null}

          {storeInfo.socialLinks && storeInfo.socialLinks.length > 0 ? (
            <RequestField label="Social Links" wide>
              <ul className="flex flex-col gap-1">
                {storeInfo.socialLinks.map((link, index) => (
                  <li key={`${link}-${index}`}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-primary underline-offset-4 hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </RequestField>
          ) : null}
        </dl>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/60 pt-3">
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Submitted
          </span>
          <span className="text-sm font-medium text-foreground">
            {formatDateTime(storeInfo.updatedAt)}
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex justify-end border-t border-border/60 pt-4">
        <SellerStoreInfoCancelButton />
      </CardFooter>
    </Card>
  );
}
