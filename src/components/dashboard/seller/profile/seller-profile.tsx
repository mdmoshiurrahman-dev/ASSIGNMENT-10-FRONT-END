"use client";

import { Lock, Save, ShieldCheck, Store } from "lucide-react";
import { useState } from "react";

import { ProfilePhotoUpload } from "@/components/dashboard/shared/profile-photo-upload";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

import {
  SellerStoreInfoCard,
  type SellerStoreInfoValues,
} from "./seller-store-info-card";
import {
  SellerVerificationCard,
  type SellerVerificationStatus,
} from "./seller-verification-card";

const DUMMY_SELLER = {
  name: "Nadia Rahman",
  email: "nadia.rahman@example.com",
  image: "",
  phone: "01898765432",
  bio: "Product designer building UI kits, React templates, and Figma resources.",
  storeName: "Nadia's Digital Studio",
  storeDescription:
    "Curated UI kits, React templates, and design resources for modern product teams.",
  contactEmail: "hello@nadiasstudio.com",
  verificationStatus: "approved" as SellerVerificationStatus,
  verifiedAt: "2026-01-15T10:00:00.000Z",
  publicProfileHref: "/sellers/nadia-rahman",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PM";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

export function SellerProfile() {
  const [name, setName] = useState(DUMMY_SELLER.name);
  const [image, setImage] = useState(DUMMY_SELLER.image);
  const [phone, setPhone] = useState(DUMMY_SELLER.phone);
  const [bio, setBio] = useState(DUMMY_SELLER.bio);

  const [storeInfo, setStoreInfo] = useState<SellerStoreInfoValues>({
    storeName: DUMMY_SELLER.storeName,
    contactEmail: DUMMY_SELLER.contactEmail,
    storeDescription: DUMMY_SELLER.storeDescription,
  });

  const [verificationStatus, setVerificationStatus] =
    useState<SellerVerificationStatus>(DUMMY_SELLER.verificationStatus);
  const [verificationDetails, setVerificationDetails] = useState("");

  const isVerifiedSeller = verificationStatus === "approved";

  function handleSavePersonalInfo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.add({
      type: "success",
      description: "Your profile changes have been saved.",
    });
  }

  function handleSaveStoreInfo() {
    toast.add({
      type: "success",
      description: "Your store information has been saved.",
    });
  }

  function handleSubmitVerification() {
    setVerificationStatus("pending");
    toast.add({
      type: "success",
      description: "Your verification request has been submitted.",
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
          Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal information and store profile.
        </p>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar className="size-16 shrink-0 sm:size-20">
              {image ? <AvatarImage src={image} alt={name || "Profile"} /> : null}
              <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                {getInitials(name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold tracking-tight">
                {name || "Your profile"}
              </h2>
              <p className="truncate text-sm text-muted-foreground">
                {DUMMY_SELLER.email}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="h-6 gap-1.5 border-accent-foreground/15 bg-accent px-2.5 text-xs font-medium text-accent-foreground"
                >
                  <Store className="size-3.5" aria-hidden="true" />
                  Seller
                </Badge>
                <Badge
                  variant="outline"
                  className="h-6 gap-1.5 border-[#059669]/20 bg-[#ECFDF5] px-2.5 text-xs font-medium text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]"
                >
                  <span
                    className="size-1.5 rounded-full bg-current"
                    aria-hidden="true"
                  />
                  Active
                </Badge>
                {isVerifiedSeller ? (
                  <Badge
                    variant="outline"
                    className="h-6 gap-1.5 border-[#059669]/20 bg-[#ECFDF5] px-2.5 text-xs font-medium text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]"
                  >
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    Verified Seller
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSavePersonalInfo}>
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Update your name, profile photo, contact number, and bio.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="seller-name">Full Name</FieldLabel>
                  <Input
                    id="seller-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your full name"
                    className="h-10"
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="seller-phone">Phone</FieldLabel>
                  <Input
                    id="seller-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="h-10"
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="seller-photo">Profile Photo</FieldLabel>
                <ProfilePhotoUpload
                  id="seller-photo"
                  value={image}
                  initials={getInitials(name)}
                  onChange={setImage}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seller-bio">Bio</FieldLabel>
                <Textarea
                  id="seller-bio"
                  value={bio}
                  onChange={(event) => setBio(event.target.value)}
                  placeholder="Tell others a little about yourself."
                  rows={4}
                  maxLength={300}
                />
                <FieldDescription>{bio.length}/300 characters</FieldDescription>
              </Field>
            </FieldGroup>
          </CardContent>

          <CardFooter className="justify-end">
            <Button type="submit" className="h-10 px-4">
              <Save data-icon="inline-start" aria-hidden="true" />
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      </form>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>
            Your role and account status are locked and managed by PixelMart.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Lock className="size-3.5" aria-hidden="true" />
                Role
              </dt>
              <dd>
                <Badge
                  variant="outline"
                  className="h-6 border-accent-foreground/15 bg-accent px-2.5 text-xs font-medium text-accent-foreground"
                >
                  Seller
                </Badge>
              </dd>
            </div>

            <div className="flex flex-col gap-2">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Lock className="size-3.5" aria-hidden="true" />
                Account Status
              </dt>
              <dd>
                <Badge
                  variant="outline"
                  className="h-6 gap-1.5 border-[#059669]/20 bg-[#ECFDF5] px-2.5 text-xs font-medium text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]"
                >
                  <span
                    className="size-1.5 rounded-full bg-current"
                    aria-hidden="true"
                  />
                  Active
                </Badge>
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <SellerStoreInfoCard
        values={storeInfo}
        publicProfileHref={DUMMY_SELLER.publicProfileHref}
        onChange={setStoreInfo}
        onSave={handleSaveStoreInfo}
      />

      <SellerVerificationCard
        status={verificationStatus}
        details={verificationDetails}
        verifiedAt={DUMMY_SELLER.verifiedAt}
        onDetailsChange={setVerificationDetails}
        onSubmit={handleSubmitVerification}
      />
    </div>
  );
}
