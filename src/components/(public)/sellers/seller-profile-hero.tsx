import Image from "next/image";
import {
  BadgeCheck,
  Calendar,
  ExternalLink,
  Globe,
  Mail,
  Package,
  ShoppingBag,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type { SellerProfileData } from "./types";

type SellerProfileHeroProps = {
  seller: SellerProfileData;
};

function formatJoinedDate(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "New creator";
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function getLinkLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Website";
  }
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function SellerProfileHero({ seller }: SellerProfileHeroProps) {
  const joinedLabel = formatJoinedDate(seller.joinedAt);

  const metrics = seller.stats
    ? [
        {
          label: "Published Products",
          value: String(seller.stats.totalProducts),
          hint: "Approved assets",
          icon: Package,
        },
        {
          label: "Total Sales",
          value: seller.stats.totalSales.toLocaleString("en-US"),
          hint: "Verified purchases",
          icon: ShoppingBag,
        },
        {
          label: "Average Rating",
          value:
            seller.stats.totalReviews > 0
              ? `${seller.stats.averageRating.toFixed(1)} / 5`
              : "New",
          hint:
            seller.stats.totalReviews > 0
              ? `${seller.stats.totalReviews} verified reviews`
              : "No reviews yet",
          icon: Star,
        },
        {
          label: "Member Since",
          value: joinedLabel,
          hint: seller.isVerifiedSeller ? "Verified creator" : "Active creator",
          icon: Calendar,
        },
      ]
    : [];

  return (
    <section aria-label="Seller profile overview" className="space-y-5">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="h-28 bg-gradient-to-r from-primary/15 via-sky-500/10 to-emerald-500/15 sm:h-36" />

        <div className="px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border-4 border-card bg-muted shadow-md sm:size-28">
                {seller.image ? (
                  <Image
                    src={seller.image}
                    alt={`${seller.name} avatar`}
                    fill
                    sizes="(max-width: 640px) 96px, 112px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-primary/10 text-2xl font-bold text-primary">
                    {getInitials(seller.name)}
                  </div>
                )}
              </div>

              <div className="space-y-1.5 pb-0.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {seller.storeName}
                  </h1>
                </div>
                <p className="text-sm text-muted-foreground">
                  by{" "}
                  <span className="font-medium text-foreground">
                    {seller.name}
                  </span>{" "}
                  <span aria-hidden="true">·</span> Joined {joinedLabel}
                </p>
              </div>
            </div>

            {seller.contactEmail && (
              <Button
                nativeButton={false}
                render={<a href={`mailto:${seller.contactEmail}`} />}
                className="w-full shrink-0 sm:w-auto"
              >
                <Mail className="size-4" aria-hidden="true" />
                Contact Store
              </Button>
            )}
          </div>
        </div>
      </div>

      {metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {metrics.map(({ label, value, hint, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                  {label}
                </p>
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2 font-mono text-xl font-bold tracking-tight sm:text-2xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
