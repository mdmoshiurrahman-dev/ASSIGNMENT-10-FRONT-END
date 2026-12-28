import { Mail, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import type { SellerSaleDetail } from "./types";

type SaleDetailBuyerCardProps = {
  buyer: SellerSaleDetail["buyer"];
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "PM";
  }

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

export function SaleDetailBuyerCard({ buyer }: SaleDetailBuyerCardProps) {
  return (
    <section
      aria-labelledby="sale-buyer-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <UserRound className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="sale-buyer-heading"
          className="text-base font-semibold tracking-tight sm:text-lg"
        >
          Buyer
        </h2>
      </div>

      <div className="mt-4 flex items-center gap-3.5">
        <Avatar className="size-12 shrink-0">
          {buyer.image ? (
            <AvatarImage src={buyer.image} alt={buyer.name || "Buyer"} />
          ) : null}
          <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
            {getInitials(buyer.name)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <p className="truncate font-semibold">{buyer.name}</p>
          <a
            href={`mailto:${buyer.email}`}
            className="inline-flex max-w-full items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            aria-label={`Email buyer at ${buyer.email}`}
          >
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{buyer.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
