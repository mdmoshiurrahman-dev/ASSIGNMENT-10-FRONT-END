"use client";

import {
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Store,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { ProfilePhotoUpload } from "@/components/dashboard/shared/profile-photo-upload";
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
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

export const MAX_SOCIAL_LINKS = 5;

export type SellerStoreValues = {
  storeName: string;
  contactEmail: string;
  storeDescription: string;
  plannedProducts: string;
  socialLinks: string[];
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

function getInitials(value: string): string {
  const parts = value.trim().split(/\s+/).filter(Boolean);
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
  };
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
  if (
    !EMAIL_PATTERN.test(values.contactEmail) ||
    values.contactEmail.length > 254
  ) {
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
  initial: SellerStoreValues;
  image: string | null;
  isSaving?: boolean;
  onSave: (
    values: SellerStoreValues,
    imageFile: File | null,
    imagePreview: string,
  ) => Promise<boolean>;
};

export function SellerStoreInfoCard({
  initial,
  image,
  isSaving = false,
  onSave,
}: SellerStoreInfoCardProps) {
  const [draft, setDraft] = useState<SellerStoreValues>(initial);
  const [imagePreview, setImagePreview] = useState(image ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const normalizedInitial = normalizeValues(initial);
  const normalizedDraft = normalizeValues(draft);
  const fieldsChanged =
    JSON.stringify(normalizedDraft) !== JSON.stringify(normalizedInitial);
  const imageChanged = imageFile !== null || imagePreview !== (image ?? "");
  const isDirty = fieldsChanged || imageChanged;

  function updateField<K extends keyof SellerStoreValues>(
    field: K,
    value: SellerStoreValues[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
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
    setDraft(initial);
    setImagePreview(image ?? "");
    setImageFile(null);
    setErrors({});
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateStoreValues(normalizedDraft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.add({
        type: "error",
        description: "Fix the highlighted fields before you save.",
      });
      return;
    }

    if (!isDirty) {
      toast.add({
        type: "error",
        description: "Change at least one field or the store image to save.",
      });
      return;
    }

    await onSave(normalizedDraft, imageFile, imagePreview);
  }

  const isBusy = isSaving;

  return (
    <form onSubmit={handleSubmit}>
      <Card className="border-border/80">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Store className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle>Store Information</CardTitle>
          </div>
          <CardDescription>
            Update your store details and image.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold text-foreground">
              Request a change
            </h3>
            <p className="text-xs text-muted-foreground">
              Edit your store details and upload a store image.
            </p>
          </div>

          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="seller-store-photo">Store Image</FieldLabel>
              <ProfilePhotoUpload
                id="seller-store-photo"
                value={imagePreview}
                initials={getInitials(draft.storeName)}
                onChange={setImagePreview}
                onFileSelect={setImageFile}
                disabled={isBusy}
              />
              <FieldDescription>
                This image is used as your store image and profile photo.
              </FieldDescription>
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

        <CardFooter className="flex flex-wrap items-center justify-end gap-2 border-t border-border/60 pt-4">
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
          <Button type="submit" disabled={!isDirty || isBusy} className="h-10 px-4">
            {isSaving ? (
              <Loader2
                className="animate-spin"
                data-icon="inline-start"
                aria-hidden="true"
              />
            ) : (
              <Save data-icon="inline-start" aria-hidden="true" />
            )}
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
