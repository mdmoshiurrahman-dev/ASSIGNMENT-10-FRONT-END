import Link from "next/link";
import { ArrowUpRight, Mail, UserRound } from "lucide-react";

import { DetailField } from "@/components/dashboard/admin/users/user-detail-field";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import { getInitials } from "../order-utils";
import { OrderDetailCardHeader } from "./order-detail-card-header";
import type { AdminOrderDetail, BuyerAccountStatus } from "./types";

type OrderDetailBuyerCardProps = {
  buyer: AdminOrderDetail["buyer"];
  phone: string;
  className?: string;
};

const BUYER_STATUS_STYLES: Record<BuyerAccountStatus, string> = {
  Active:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Blocked: "border-destructive/20 bg-destructive/10 text-destructive",
};

export function OrderDetailBuyerCard({
  buyer,
  phone,
  className,
}: OrderDetailBuyerCardProps) {
  return (
    <Card className={cn(className)}>
      <OrderDetailCardHeader
        icon={UserRound}
        title="Buyer"
        description="Customer and checkout contact for this order."
      />

      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3.5">
          <Avatar className="size-12 shrink-0">
            {buyer.image ? (
              <AvatarImage src={buyer.image} alt={buyer.name} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
              {getInitials(buyer.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-foreground">
                {buyer.name}
              </p>
              <Badge
                variant="outline"
                className={cn(
                  "h-5 gap-1.5 rounded-full px-2 text-[11px] font-medium",
                  BUYER_STATUS_STYLES[buyer.status],
                )}
              >
                <span
                  className="size-1.5 rounded-full bg-current"
                  aria-hidden="true"
                />
                {buyer.status}
              </Badge>
            </div>

            <a
              href={`mailto:${buyer.email}`}
              className="mt-0.5 inline-flex max-w-full items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              aria-label={`Email buyer at ${buyer.email}`}
            >
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{buyer.email}</span>
            </a>
          </div>
        </div>

        <Separator />

        <dl className="grid gap-4 sm:grid-cols-2">
          <DetailField label="Checkout phone" value={phone} />
          <DetailField label="Buyer ID" value={buyer.id} mono />
        </dl>

        <Button
          nativeButton={false}
          render={<Link href={`/dashboard/admin/users/${buyer.id}`} />}
          variant="outline"
          size="sm"
          className="w-fit cursor-pointer rounded-full px-3"
        >
          View buyer profile
          <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </CardContent>
    </Card>
  );
}
