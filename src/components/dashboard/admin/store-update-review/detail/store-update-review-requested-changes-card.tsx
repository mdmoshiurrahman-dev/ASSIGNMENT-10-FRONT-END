import Image from "next/image";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlignLeft,
  ArrowUpRight,
  AtSign,
  ImageIcon,
  Link2,
  Package,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { StoreUpdateReviewDetailRequest } from "./types";

type RequestedField = {
  key: string;
  label: string;
  icon: LucideIcon;
  value: ReactNode;
  wide?: boolean;
};

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

function buildRequestedFields(
  request: StoreUpdateReviewDetailRequest,
): RequestedField[] {
  const fields: RequestedField[] = [];

  const storeName = request.storeName?.trim();
  if (storeName) {
    fields.push({
      key: "storeName",
      label: "Store Name",
      icon: Store,
      value: storeName,
    });
  }

  const contactEmail = request.contactEmail?.trim();
  if (contactEmail) {
    fields.push({
      key: "contactEmail",
      label: "Contact Email",
      icon: AtSign,
      value: contactEmail,
    });
  }

  const storeDescription = request.storeDescription?.trim();
  if (storeDescription) {
    fields.push({
      key: "storeDescription",
      label: "Store Description",
      icon: AlignLeft,
      value: <span className="whitespace-pre-line">{storeDescription}</span>,
      wide: true,
    });
  }

  const plannedProducts = request.plannedProducts?.trim();
  if (plannedProducts) {
    fields.push({
      key: "plannedProducts",
      label: "Planned Products",
      icon: Package,
      value: <span className="whitespace-pre-line">{plannedProducts}</span>,
      wide: true,
    });
  }

  const socialLinks = request.socialLinks?.filter((link) => link.trim());
  if (socialLinks && socialLinks.length > 0) {
    fields.push({
      key: "socialLinks",
      label: "Social Links",
      icon: Link2,
      wide: true,
      value: (
        <ul className="flex flex-col gap-1.5">
          {socialLinks.map((link, index) => {
            const trimmed = link.trim();

            return (
              <li
                key={`${trimmed}-${index}`}
                className="flex items-center gap-1.5"
              >
                {isHttpUrl(trimmed) ? (
                  <a
                    href={trimmed}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-0 items-center gap-1 break-all text-primary underline-offset-4 hover:underline"
                  >
                    <span className="break-all">{trimmed}</span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="break-all">{trimmed}</span>
                )}
              </li>
            );
          })}
        </ul>
      ),
    });
  }

  const image = request.image?.trim();
  if (image) {
    fields.push({
      key: "image",
      label: "Store Image",
      icon: ImageIcon,
      wide: true,
      value: (
        <div className="relative aspect-[16/9] w-full max-w-md overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10">
          <Image
            src={image}
            alt="Requested store image"
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-cover"
          />
        </div>
      ),
    });
  }

  return fields;
}

type StoreUpdateReviewRequestedChangesCardProps = {
  request: StoreUpdateReviewDetailRequest;
  className?: string;
};

export function StoreUpdateReviewRequestedChangesCard({
  request,
  className,
}: StoreUpdateReviewRequestedChangesCardProps) {
  const fields = buildRequestedFields(request);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Requested changes</CardTitle>
        <CardAction>
          <Badge variant="secondary" className="rounded-full px-2.5">
            {fields.length} {fields.length === 1 ? "field" : "fields"}
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent>
        {fields.length > 0 ? (
          <dl className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div
                  key={field.key}
                  className={cn(
                    "rounded-xl border border-border/60 bg-muted/20 p-4 transition-colors hover:bg-muted/30",
                    field.wide && "sm:col-span-2",
                  )}
                >
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {field.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed break-words text-foreground">
                    {field.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        ) : (
          <p className="rounded-xl border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
            This request has no field changes.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
