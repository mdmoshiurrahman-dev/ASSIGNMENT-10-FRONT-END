"use client";

import {
  Calendar,
  Clock,
  Lock,
  Mail,
  RotateCcw,
  Save,
  ShieldAlert,
  Store,
  UserRound,
} from "lucide-react";
import { useState } from "react";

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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { formatDateTime } from "@/lib/format-date";

import {
  SellerStoreInfoCard,
  type SellerStoreChanges,
  type SellerStoreEditRequest,
  type SellerStoreValues,
} from "./seller-store-info-card";
import {
  SellerVerificationCard,
  type SellerVerificationStatus,
} from "./seller-verification-card";

const DUMMY_SELLER = {
  name: "Nadia Rahman",
  email: "nadia.rahman@example.com",
  phone: "01898765432",
  memberSince: "2025-11-02T09:30:00.000Z",
  updatedAt: "2026-01-15T10:00:00.000Z",
  // Live, approved store data from sellerApplications.
  store: {
    storeName: "Nadia's Digital Studio",
    storeDescription:
      "Curated UI kits, React templates, and design resources for modern product teams.",
    contactEmail: "hello@nadiasstudio.com",
    plannedProducts:
      "React dashboard templates, Tailwind UI kits, and Figma design systems for web apps.",
    socialLinks: [
      "https://dribbble.com/nadiarahman",
      "https://www.linkedin.com/in/nadia-rahman",
    ],
    photo: "",
  } satisfies SellerStoreValues,
  verificationStatus: "approved" as SellerVerificationStatus,
  verifiedAt: "2026-01-15T10:00:00.000Z",
  publicProfileHref: "/sellers/nadia-rahman",
};

type PersonalInfo = {
  name: string;
  phone: string;
};

const PHONE_PATTERN = /^01\d{9}$/;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PM";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

export function SellerProfile() {
  const [savedPersonal, setSavedPersonal] = useState<PersonalInfo>({
    name: DUMMY_SELLER.name,
    phone: DUMMY_SELLER.phone,
  });
  const [personal, setPersonal] = useState<PersonalInfo>(savedPersonal);
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [isSavingPersonal, setIsSavingPersonal] = useState(false);

  // Live store data from the approved sellerApplications document.
  const [liveStore] = useState<SellerStoreValues>(DUMMY_SELLER.store);
  // Editable copy for the store form. Starts from live data.
  const [storeDraft, setStoreDraft] = useState<SellerStoreValues>(liveStore);
  // The seller's current edit request (sellerEditApplications). Dummy: none.
  const [editRequest, setEditRequest] = useState<SellerStoreEditRequest | null>(
    null,
  );
  const [isSavingStore, setIsSavingStore] = useState(false);
  const [isWithdrawingStore, setIsWithdrawingStore] = useState(false);

  const [verificationStatus, setVerificationStatus] =
    useState<SellerVerificationStatus>(DUMMY_SELLER.verificationStatus);
  const [verificationDetails, setVerificationDetails] = useState("");
  const [isSubmittingVerification, setIsSubmittingVerification] =
    useState(false);

  const isPersonalDirty =
    personal.name !== savedPersonal.name ||
    personal.phone !== savedPersonal.phone;

  function updatePersonal<K extends keyof PersonalInfo>(
    field: K,
    value: PersonalInfo[K],
  ) {
    setPersonal((current) => ({ ...current, [field]: value }));
  }

  function handleResetPersonal() {
    setPersonal(savedPersonal);
    setNameError(null);
    setPhoneError(null);
  }

  async function handleSavePersonalInfo(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    const trimmedName = personal.name.trim();
    const trimmedPhone = personal.phone.trim();

    const nextNameError = trimmedName
      ? trimmedName.length > 100
        ? "Name must be 100 characters or less."
        : null
      : "Full name is required.";
    const nextPhoneError =
      trimmedPhone && !PHONE_PATTERN.test(trimmedPhone)
        ? "Enter a valid phone number like 01898765432."
        : null;

    setNameError(nextNameError);
    setPhoneError(nextPhoneError);
    if (nextNameError || nextPhoneError) return;

    setIsSavingPersonal(true);
    try {
      // Dummy save. Replace with PATCH /api/v1/seller/profile later.
      await new Promise((resolve) => setTimeout(resolve, 700));
      const next: PersonalInfo = {
        name: trimmedName,
        phone: trimmedPhone,
      };
      setPersonal(next);
      setSavedPersonal(next);
      toast.add({
        type: "success",
        description: "Your personal information has been saved.",
      });
    } finally {
      setIsSavingPersonal(false);
    }
  }

  async function handleSaveStoreChanges(changes: SellerStoreChanges) {
    setIsSavingStore(true);
    try {
      // Dummy save. Replace with PUT /api/v1/seller/edit-application later.
      // That endpoint deletes the old request by sellerId, then inserts a new
      // pending document. If the insert fails, show an error.
      await new Promise((resolve) => setTimeout(resolve, 700));
      const wasRejected = editRequest?.status === "rejected";
      setEditRequest({
        status: "pending",
        changes,
        submittedAt: new Date().toISOString(),
        reviewedAt: null,
        rejectionReason: null,
      });
      toast.add({
        type: "success",
        description: wasRejected
          ? "Your edit request has been sent again for Admin approval."
          : "Your edit request has been sent to Admin for approval.",
      });
    } finally {
      setIsSavingStore(false);
    }
  }

  async function handleWithdrawStoreRequest() {
    setIsWithdrawingStore(true);
    try {
      // Dummy withdraw. Replace with DELETE /api/v1/seller/edit-application.
      await new Promise((resolve) => setTimeout(resolve, 700));
      setEditRequest(null);
      setStoreDraft(liveStore);
      toast.add({
        type: "success",
        description: "Your edit request has been withdrawn.",
      });
    } finally {
      setIsWithdrawingStore(false);
    }
  }

  async function handleSubmitVerification() {
    if (!verificationDetails.trim()) {
      toast.add({
        type: "error",
        description: "Please add your verification details.",
      });
      return;
    }

    setIsSubmittingVerification(true);
    try {
      // Dummy submit. Replace with POST /api/v1/seller-applications/verification.
      await new Promise((resolve) => setTimeout(resolve, 700));
      setVerificationStatus("pending");
      setVerificationDetails("");
      toast.add({
        type: "success",
        description: "Your verification request has been submitted.",
      });
    } finally {
      setIsSubmittingVerification(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
          Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal information, request store changes for Admin
          approval, and send your verification request.
        </p>
      </div>

      {/* Summary Banner */}
      <Card className="overflow-hidden border-border/80 bg-gradient-to-br from-card via-card to-muted/40 py-0">
        <CardContent className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar className="size-11 shrink-0 ring-2 ring-primary/15 sm:size-12">
              {liveStore.photo ? (
                <AvatarImage
                  src={liveStore.photo}
                  alt={liveStore.storeName || "Store"}
                />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {getInitials(personal.name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight sm:text-lg">
                {personal.name || "Your profile"}
              </h2>
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {DUMMY_SELLER.email}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="h-6 gap-1.5 border-primary/20 bg-primary/10 px-2.5 text-xs font-medium text-primary"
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
          </div>
        </CardContent>
      </Card>

      {/* Editable Personal Information (direct save, no Admin review) */}
      <form onSubmit={handleSavePersonalInfo}>
        <Card className="border-border/80">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Update your name and phone number. Changes are saved directly.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={nameError ? true : undefined}>
                  <FieldLabel htmlFor="seller-name">Full Name</FieldLabel>
                  <Input
                    id="seller-name"
                    value={personal.name}
                    onChange={(event) => {
                      updatePersonal("name", event.target.value);
                      if (nameError) setNameError(null);
                    }}
                    placeholder="Your full name"
                    className="h-10"
                    maxLength={100}
                    disabled={isSavingPersonal}
                    aria-invalid={nameError ? true : undefined}
                    required
                  />
                  <FieldError
                    errors={nameError ? [{ message: nameError }] : undefined}
                  />
                </Field>

                <Field data-invalid={phoneError ? true : undefined}>
                  <FieldLabel htmlFor="seller-phone">Phone</FieldLabel>
                  <Input
                    id="seller-phone"
                    type="tel"
                    inputMode="numeric"
                    value={personal.phone}
                    onChange={(event) => {
                      updatePersonal("phone", event.target.value);
                      if (phoneError) setPhoneError(null);
                    }}
                    placeholder="01XXXXXXXXX"
                    className="h-10"
                    disabled={isSavingPersonal}
                    aria-invalid={phoneError ? true : undefined}
                  />
                  {phoneError ? (
                    <FieldError errors={[{ message: phoneError }]} />
                  ) : (
                    <FieldDescription>
                      Used for order updates only. Not shown publicly.
                    </FieldDescription>
                  )}
                </Field>
              </div>
            </FieldGroup>
          </CardContent>

          <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
            <p className="text-xs text-muted-foreground">
              Email address is managed in Account Information.
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                disabled={!isPersonalDirty || isSavingPersonal}
                onClick={handleResetPersonal}
                className="h-10 px-4"
              >
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                Reset
              </Button>
              <Button
                type="submit"
                disabled={!isPersonalDirty || isSavingPersonal}
                className="h-10 px-4"
              >
                <Save data-icon="inline-start" aria-hidden="true" />
                {isSavingPersonal ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </form>

      {/* Store Information (live data + edit request for Admin approval) */}
      <SellerStoreInfoCard
        live={liveStore}
        draft={storeDraft}
        request={editRequest}
        publicProfileHref={DUMMY_SELLER.publicProfileHref}
        isSaving={isSavingStore}
        isWithdrawing={isWithdrawingStore}
        onChange={setStoreDraft}
        onSave={handleSaveStoreChanges}
        onWithdraw={handleWithdrawStoreRequest}
      />

      {/* Seller Verification */}
      <SellerVerificationCard
        status={verificationStatus}
        details={verificationDetails}
        verifiedAt={DUMMY_SELLER.verifiedAt}
        isSubmitting={isSubmittingVerification}
        onDetailsChange={setVerificationDetails}
        onSubmit={handleSubmitVerification}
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
                {DUMMY_SELLER.email}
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
                  Seller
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
                {formatDateTime(DUMMY_SELLER.memberSince)}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5 sm:col-span-2">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Clock className="size-3.5" aria-hidden="true" />
                Last Updated
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {formatDateTime(DUMMY_SELLER.updatedAt)}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
