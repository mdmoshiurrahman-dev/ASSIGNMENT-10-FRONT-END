"use client";

import {
  Calendar,
  Clock,
  ExternalLink,
  Lock,
  Mail,
  ShieldAlert,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { formatDateTime } from "@/lib/format-date";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { cn } from "@/lib/utils";

import {
  SellerPersonalInfoCard,
  type SellerPersonalInfo,
} from "./seller-personal-info-card";
import {
  SellerStoreInfoCard,
  type SellerStoreValues,
} from "./seller-store-info-card";

export type SellerProfileData = {
  id: string;
  name: string;
  image: string | null;
  phone: string;
  email: string;
  role: string;
  createdAt: string | null;
  updatedAt: string | null;
  store: SellerStoreValues;
};

const PROFILE_ENDPOINT = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile`;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PM";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

type SellerProfileProps = {
  profile: SellerProfileData;
};

export function SellerProfile({ profile }: SellerProfileProps) {
 
  const sellerPersonalInfo:SellerPersonalInfo = {name:profile.name, phone:profile.phone}

  const [savedImage, setSavedImage] = useState<string | null>(profile.image);
  const [savedStore, setSavedStore] = useState<SellerStoreValues>(
    profile.store,
  );
  const [storeFormVersion, setStoreFormVersion] = useState(0);
  const [isSavingStore, setIsSavingStore] = useState(false);

  async function handleSaveStoreChanges(
    values: SellerStoreValues,
    imageFile: File | null,
    imagePreview: string,
  ): Promise<boolean> {
    setIsSavingStore(true);
    try {
      const token = await getJwtTokenInClient();
      if (!token) {
        toast.add({
          type: "error",
          description: "Please sign in again.",
        });
        return false;
      }

      let nextImage: string | null | undefined;

      if (imageFile) {
        const uploadedUrl = await uploadImageToImgBB(imageFile);
        if (!uploadedUrl) {
          toast.add({
            type: "error",
            description: "Image upload failed. Please try again.",
          });
          return false;
        }
        nextImage = uploadedUrl;
      } else if (imagePreview !== (savedImage ?? "")) {
        nextImage = imagePreview || null;
      }

      const res = await fetcher(PROFILE_ENDPOINT, token, "PATCH", {
        ...values,
        ...(nextImage !== undefined ? { image: nextImage } : {}),
      });
      const result = await res.json().catch(() => null);

      if (!res.ok) {
        toast.add({
          type: "error",
          description:
            result?.message ?? "Failed to save your store information.",
        });
        return false;
      }

      setSavedStore(values);
      if (nextImage !== undefined) {
        setSavedImage(nextImage);
      }
      setStoreFormVersion((version) => version + 1);
      toast.add({
        type: "success",
        description: "Your store information has been saved.",
      });
      return true;
    } catch {
      toast.add({
        type: "error",
        description:
          "Something went wrong while saving your store information.",
      });
      return false;
    } finally {
      setIsSavingStore(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold tracking-tight md:text-2xl">
            Profile
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your personal information and store details.
          </p>
        </div>

        <Link
          href={`/sellers/${profile.id}`}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-10 w-fit shrink-0 gap-1.5 px-4",
          )}
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Public Profile
        </Link>
      </div>

      {/* Summary Banner */}
      <Card className="overflow-hidden border-border/80 bg-gradient-to-br from-card via-card to-muted/40 py-0">
        <CardContent className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar className="size-11 shrink-0 ring-2 ring-primary/15 sm:size-12">
              {savedImage ? (
                <AvatarImage
                  src={savedImage}
                  alt={profile.name}
                />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {getInitials(profile.name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight sm:text-lg">
                {profile.name}
              </h2>
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {profile.email}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information form */}
      <SellerPersonalInfoCard
        initial={sellerPersonalInfo}
      />

      {/* Store Information form */}
      <SellerStoreInfoCard
        key={storeFormVersion}
        initial={savedStore}
        image={savedImage}
        isSaving={isSavingStore}
        onSave={handleSaveStoreChanges}
      />

      {/* Read-Only Account Information */}
      <Card className="border-border/80">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle>Account Information</CardTitle>
          </div>
          <CardDescription>
            These fields are read-only and managed automatically by PixelMart.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Mail className="size-3.5" aria-hidden="true" />
                Email Address
              </dt>
              <dd className="truncate text-sm font-medium text-foreground">
                {profile.email}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <UserRound className="size-3.5" aria-hidden="true" />
                Role
              </dt>
              <dd>
                <Badge
                  variant="outline"
                  className="h-6 border-primary/20 bg-primary/10 px-2.5 text-xs font-medium capitalize text-primary"
                >
                  {profile.role || "Seller"}
                </Badge>
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <ShieldAlert className="size-3.5" aria-hidden="true" />
                Account Status
              </dt>
              <dd>
                <Badge
                  variant="outline"
                  className="h-6 gap-1.5 border-[#059669]/20 bg-[#ECFDF5] px-2.5 text-xs font-medium capitalize text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]"
                >
                  <span
                    className="size-1.5 rounded-full bg-current"
                    aria-hidden="true"
                  />
                  Active
                </Badge>
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Calendar className="size-3.5" aria-hidden="true" />
                Member Since
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {formatDateTime(profile.createdAt)}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5 sm:col-span-2">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Clock className="size-3.5" aria-hidden="true" />
                Last Updated
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {formatDateTime(profile.updatedAt)}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
