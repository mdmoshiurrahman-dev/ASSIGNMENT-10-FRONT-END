"use client";

import Link from "next/link";
import {
  ExternalLink,
  Link2,
  Loader2,
  Mail,
  Package,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Store,
  Trash2,
  Undo2,
} from "lucide-react";
import { useState } from "react";

import { ProfilePhotoUpload } from "@/components/dashboard/shared/profile-photo-upload";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";

export const MAX_SOCIAL_LINKS = 5;

// Store fields that the seller can change. These are the only fields sent to
// the sellerEditApplications document.
export type SellerStoreValues = {
  storeName: string;
  contactEmail: string;
  storeDescription: string;
  plannedProducts: string;
  socialLinks: string[];
  photo: string;
};

// Only the changed fields. Matches sellerEditApplications.changes.
export type SellerStoreChanges = Partial<SellerStoreValues>;

export type SellerStoreEditRequest = {
  status: "pending" | "rejected";
  changes: SellerStoreChanges;
  submittedAt: string;
  reviewedAt?: string | null;
  rejectionReason?: string | null;
};

type FieldErrors = Partial<
  Record<
    | "storeName"
    | "contactEmail"
    | "storeDescription"
    | "plannedProducts"
    | "socialLinks",
    string
  >
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

function normalizeValues(values: SellerStoreValues): SellerStoreValues {
  return {
    storeName: values.storeName.trim(),
    contactEmail: values.contactEmail.trim(),
    storeDescription: values.storeDescription.trim(),
    plannedProducts: values.plannedProducts.trim(),
    socialLinks: values.socialLinks
      .map((link) => link.trim())
      .filter((link) => link !== ""),
    photo: values.photo,
  };
}

function getChangedFields(
  next: SellerStoreValues,
  live: SellerStoreValues,
): SellerStoreChanges {
  const changes: SellerStoreChanges = {};

  if (next.storeName !== live.storeName) changes.storeName = next.storeName;
  if (next.contactEmail !== live.contactEmail) {
    changes.contactEmail = next.contactEmail;
  }
  if (next.storeDescription !== live.storeDescription) {
    changes.storeDescription = next.storeDescription;
  }
  if (next.plannedProducts !== live.plannedProducts) {
    changes.plannedProducts = next.plannedProducts;
  }
  if (JSON.stringify(next.socialLinks) !== JSON.stringify(live.socialLinks)) {
    changes.socialLinks = next.socialLinks;
  }
  if (next.photo !== live.photo) changes.photo = next.photo;

  return changes;
}

function validateStoreValues(values: SellerStoreValues): FieldErrors {
  const errors: FieldErrors = {};

  // Same limits as the sellerApplications API validation.
  if (values.storeName.length < 2 || values.storeName.length > 80) {
    errors.storeName = "Store name must be 2 to 80 characters.";
  }
  if (
    values.storeDescription.length < 20 ||
    values.storeDescription.length > 1000
  ) {
    errors.storeDescription = "Store description must be 20 to 1000 characters.";
  }
  if (!EMAIL_PATTERN.test(values.contactEmail) || values.contactEmail.length > 254) {
    errors.contactEmail = "Enter a valid contact email address.";
  }
  if (
    values.plannedProducts.length < 10 ||
    values.plannedProducts.length > 500
  ) {
    errors.plannedProducts = "Planned products must be 10 to 500 characters.";
  }
  if (values.socialLinks.length > MAX_SOCIAL_LINKS) {
    errors.socialLinks = `Add up to ${MAX_SOCIAL_LINKS} social links.`;
  } else if (
    values.socialLinks.some(
      (link) => link.length > 200 || !isHttpUrl(link),
    )
  ) {
    errors.socialLinks =
      "Each social link must be a valid http(s) URL (max 200 characters).";
  }

  return errors;
}

type SellerStoreInfoCardProps = {
  live: SellerStoreValues;
  draft: SellerStoreValues;
  request: SellerStoreEditRequest | null;
  publicProfileHref?: string;
  isSaving?: boolean;
  isWithdrawing?: boolean;
  onChange: (values: SellerStoreValues) => void;
  onSave: (changes: SellerStoreChanges) => void;
  onWithdraw: () => void;
};

export function SellerStoreInfoCard({
  live,
  draft,
  request,
  publicProfileHref,
  isSaving = false,
  isWithdrawing = false,
  onChange,
  onSave,
  onWithdraw,
}: SellerStoreInfoCardProps) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const isBusy = isSaving || isWithdrawing;

  const normalizedLive = normalizeValues(live);
  const normalizedDraft = normalizeValues(draft);
  const changes = getChangedFields(normalizedDraft, normalizedLive);
  const isDirty = Object.keys(changes).length > 0;

  function updateField<K extends keyof SellerStoreValues>(
    field: K,
    value: SellerStoreValues[K],
  ) {
    onChange({ ...draft, [field]: value });
    if (field in errors) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function updateSocialLink(index: number, value: string) {
    updateField(
      "socialLinks",
      draft.socialLinks.map((link, i) => (i === index ? value : link)),
    );
  }

  function addSocialLink() {
    if (draft.socialLinks.length >= MAX_SOCIAL_LINKS) return;
    updateField("socialLinks", [...draft.socialLinks, ""]);
  }

  function removeSocialLink(index: number) {
    updateField(
      "socialLinks",
      draft.socialLinks.filter((_, i) => i !== index),
    );
  }

  function handleReset() {
    // Back to what the seller last submitted: pending/rejected values, or the
    // live values when there is no request.
    const base = request
      ? normalizeValues({ ...live, ...request.changes })
      : live;
    onChange(base);
    setErrors({});
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateStoreValues(normalizedDraft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.add({
        type: "error",
        description: "Fix the highlighted fields before you submit.",
      });
      return;
    }

    const nextChanges = getChangedFields(normalizedDraft, normalizedLive);
    if (Object.keys(nextChanges).length === 0) {
      toast.add({
        type: "error",
        description: "Change at least one store field to send a request.",
      });
      return;
    }

    onSave(nextChanges);
  }

  const statusBadge = request ? (
    <Badge
      variant="outline"
      className={cn(
        "h-6 px-2.5 text-xs font-medium",
        request.status === "pending"
          ? "border-[#D97706]/20 bg-[#FFFBEB] text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]"
          : "border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
      )}
    >
      {request.status === "pending" ? "Waiting for approval" : "Rejected"}
    </Badge>
  ) : (
    <Badge
      variant="outline"
      className="h-6 border-[#059669]/20 bg-[#ECFDF5] px-2.5 text-xs font-medium text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]"
    >
      Approved
    </Badge>
  );

  const submitLabel = isSaving
    ? "Sending..."
    : request?.status === "rejected"
      ? "Resubmit for Review"
      : request?.status === "pending"
        ? "Update Request"
        : "Submit for Approval";

  return (
    <form onSubmit={handleSubmit}>
      <Card className="border-border/80">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Store className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle>Store Information</CardTitle>
          </div>
          <CardDescription>
            Admin approved your store details. To change them, send an edit
            request for Admin approval.
          </CardDescription>

          <CardAction className="flex items-center gap-2">
            {statusBadge}
            {publicProfileHref ? (
              <Link
                href={publicProfileHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 gap-1.5",
                )}
              >
                Public Profile
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          {/* Live store data: what buyers see now. */}
          <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-muted/40 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Live on your public profile
              </p>
            </div>

            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-background/70 p-3 sm:col-span-2">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Store Photo
                </dt>
                <dd>
                  <Avatar className="size-14">
                    {live.photo ? (
                      <AvatarImage src={live.photo} alt={live.storeName} />
                    ) : null}
                    <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                      {getInitials(live.storeName)}
                    </AvatarFallback>
                  </Avatar>
                </dd>
              </div>

              <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-background/70 p-3">
                <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  <Store className="size-3.5" aria-hidden="true" />
                  Store Name
                </dt>
                <dd className="truncate text-sm font-medium text-foreground">
                  {live.storeName}
                </dd>
              </div>

              <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-background/70 p-3">
                <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  <Mail className="size-3.5" aria-hidden="true" />
                  Store Contact Email
                </dt>
                <dd className="truncate text-sm font-medium text-foreground">
                  {live.contactEmail}
                </dd>
              </div>

              <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-background/70 p-3 sm:col-span-2">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Store Description
                </dt>
                <dd className="text-sm leading-relaxed text-foreground">
                  {live.storeDescription}
                </dd>
              </div>

              <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-background/70 p-3 sm:col-span-2">
                <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  <Package className="size-3.5" aria-hidden="true" />
                  Planned Products
                </dt>
                <dd className="text-sm leading-relaxed text-foreground">
                  {live.plannedProducts}
                </dd>
              </div>

              <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-background/70 p-3 sm:col-span-2">
                <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  <Link2 className="size-3.5" aria-hidden="true" />
                  Social Links
                </dt>
                <dd className="flex flex-col gap-1.5">
                  {live.socialLinks.length > 0 ? (
                    live.socialLinks.map((link) => (
                      <a
                        key={link}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit max-w-full items-center gap-1.5 truncate text-sm font-medium text-primary underline-offset-4 hover:underline"
                      >
                        <span className="truncate">{link}</span>
                        <ExternalLink
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Not provided
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          {/* Edit request state */}
          {request?.status === "pending" ? (
            <div className="flex items-start gap-3 rounded-xl border border-[#D97706]/20 bg-[#FFFBEB] p-3.5 text-[#D97706] dark:border-[#FBBF24]/20 dark:bg-[#78350F]/40 dark:text-[#FBBF24]">
              <ShieldAlert
                className="mt-0.5 size-4.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-sm font-medium">Waiting for Admin approval</p>
                <p className="text-xs leading-relaxed opacity-90">
                  Your live store does not change until Admin approves this
                  request. You can edit again and send a new request. The new
                  request replaces the old one.
                </p>
                <p className="text-xs opacity-80">
                  Sent: {formatDateTime(request.submittedAt)}
                </p>
              </div>
            </div>
          ) : null}

          {request?.status === "rejected" ? (
            <div className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-destructive">
              <ShieldAlert
                className="mt-0.5 size-4.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-sm font-medium">Edit request rejected</p>
                {request.rejectionReason ? (
                  <p className="text-xs leading-relaxed break-words opacity-90">
                    Reason: {request.rejectionReason}
                  </p>
                ) : null}
                <p className="text-xs leading-relaxed opacity-90">
                  Your live store is unchanged. Fix the details below and send
                  the request again.
                </p>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold text-foreground">
              Request a change
            </h3>
            <p className="text-xs text-muted-foreground">
              Only changed fields are sent to Admin. Your live store stays the
              same until the request is approved.
            </p>
          </div>

          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="seller-store-photo">Store Photo</FieldLabel>
              <ProfilePhotoUpload
                id="seller-store-photo"
                value={draft.photo}
                initials={getInitials(draft.storeName || live.storeName)}
                onChange={(value) => updateField("photo", value)}
                disabled={isBusy}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={errors.storeName ? true : undefined}>
                <FieldLabel htmlFor="seller-store-name">Store Name</FieldLabel>
                <Input
                  id="seller-store-name"
                  value={draft.storeName}
                  onChange={(event) =>
                    updateField("storeName", event.target.value)
                  }
                  placeholder="Your store name"
                  className="h-10"
                  minLength={2}
                  maxLength={80}
                  disabled={isBusy}
                  aria-invalid={errors.storeName ? true : undefined}
                  required
                />
                <FieldError
                  errors={
                    errors.storeName ? [{ message: errors.storeName }] : undefined
                  }
                />
              </Field>

              <Field data-invalid={errors.contactEmail ? true : undefined}>
                <FieldLabel htmlFor="seller-contact-email">
                  Store Contact Email
                </FieldLabel>
                <Input
                  id="seller-contact-email"
                  type="email"
                  value={draft.contactEmail}
                  onChange={(event) =>
                    updateField("contactEmail", event.target.value)
                  }
                  placeholder="store@example.com"
                  className="h-10"
                  maxLength={254}
                  disabled={isBusy}
                  aria-invalid={errors.contactEmail ? true : undefined}
                  required
                />
                <FieldError
                  errors={
                    errors.contactEmail
                      ? [{ message: errors.contactEmail }]
                      : undefined
                  }
                />
              </Field>
            </div>

            <Field data-invalid={errors.storeDescription ? true : undefined}>
              <FieldLabel htmlFor="seller-store-description">
                Store Description
              </FieldLabel>
              <Textarea
                id="seller-store-description"
                value={draft.storeDescription}
                onChange={(event) =>
                  updateField("storeDescription", event.target.value)
                }
                placeholder="Describe your store and the products you sell."
                rows={4}
                minLength={20}
                maxLength={1000}
                disabled={isBusy}
                aria-invalid={errors.storeDescription ? true : undefined}
                required
              />
              {errors.storeDescription ? (
                <FieldError
                  errors={[{ message: errors.storeDescription }]}
                />
              ) : (
                <FieldDescription>
                  {draft.storeDescription.length}/1000 characters (minimum 20)
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={errors.plannedProducts ? true : undefined}>
              <FieldLabel htmlFor="seller-planned-products">
                Planned Products
              </FieldLabel>
              <Textarea
                id="seller-planned-products"
                value={draft.plannedProducts}
                onChange={(event) =>
                  updateField("plannedProducts", event.target.value)
                }
                placeholder="Tell Admin what you plan to sell."
                rows={3}
                minLength={10}
                maxLength={500}
                disabled={isBusy}
                aria-invalid={errors.plannedProducts ? true : undefined}
                required
              />
              {errors.plannedProducts ? (
                <FieldError errors={[{ message: errors.plannedProducts }]} />
              ) : (
                <FieldDescription>
                  {draft.plannedProducts.length}/500 characters (minimum 10)
                </FieldDescription>
              )}
            </Field>

            <Field data-invalid={errors.socialLinks ? true : undefined}>
              <FieldLabel>Social Links</FieldLabel>
              {draft.socialLinks.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {draft.socialLinks.map((link, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={link}
                        onChange={(event) =>
                          updateSocialLink(index, event.target.value)
                        }
                        placeholder="https://"
                        type="url"
                        className="h-10"
                        maxLength={200}
                        disabled={isBusy}
                        aria-label={`Social link ${index + 1}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        disabled={isBusy}
                        onClick={() => removeSocialLink(index)}
                        aria-label={`Remove social link ${index + 1}`}
                        className="size-10 shrink-0 text-muted-foreground"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No social links added.
                </p>
              )}
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={
                    isBusy || draft.socialLinks.length >= MAX_SOCIAL_LINKS
                  }
                  onClick={addSocialLink}
                  className="h-9"
                >
                  <Plus data-icon="inline-start" aria-hidden="true" />
                  Add Link
                </Button>
              </div>
              {errors.socialLinks ? (
                <FieldError errors={[{ message: errors.socialLinks }]} />
              ) : (
                <FieldDescription>
                  Up to {MAX_SOCIAL_LINKS} http(s) links.{" "}
                  {draft.socialLinks.length}/{MAX_SOCIAL_LINKS} added.
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
          <span className="text-xs text-muted-foreground">
            {request
              ? `${request.status === "pending" ? "Sent" : "Rejected"}: ${formatDateTime(request.submittedAt)}`
              : "No pending edit request."}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {request?.status === "pending" ? (
              <Button
                type="button"
                variant="outline"
                disabled={isBusy}
                onClick={onWithdraw}
                className="h-10 px-4"
              >
                {isWithdrawing ? (
                  <Loader2
                    className="animate-spin"
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                ) : (
                  <Undo2 data-icon="inline-start" aria-hidden="true" />
                )}
                {isWithdrawing ? "Withdrawing..." : "Withdraw"}
              </Button>
            ) : null}
            <Button
              type="button"
              variant="ghost"
              disabled={!isDirty || isBusy}
              onClick={handleReset}
              className="h-10 px-4"
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Reset
            </Button>
            <Button
              type="submit"
              disabled={!isDirty || isBusy}
              className="h-10 px-4"
            >
              {isSaving ? (
                <Loader2
                  className="animate-spin"
                  data-icon="inline-start"
                  aria-hidden="true"
                />
              ) : (
                <Save data-icon="inline-start" aria-hidden="true" />
              )}
              {submitLabel}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}
