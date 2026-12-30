"use client";

import {
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Store,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ProfilePhotoUpload } from "@/components/dashboard/shared/profile-photo-upload";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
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
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { uploadImageToImgBB } from "@/lib/imgbb";

import {
  sellerStoreInfoSchema,
  type SellerStoreInfoValues,
} from "./seller-store-info-schema";
import { useRouter } from "next/navigation";

export const MAX_SOCIAL_LINKS = 5;

const STORE_INFO_ENDPOINT = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/store-info`;

export type SellerStoreValues = {
  storeName: string;
  contactEmail: string;
  storeDescription: string;
  plannedProducts: string;
  socialLinks: string[];
};

type SellerStoreInfoCardProps = {
  initial: SellerStoreValues;
  image: string | null;
  isPending?: boolean;
};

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

function readFormValues(
  form: HTMLFormElement | null,
  socialLinks: string[],
): SellerStoreValues {
  const formData = form ? new FormData(form) : null;

  return normalizeValues({
    storeName: String(formData?.get("storeName") ?? ""),
    contactEmail: String(formData?.get("contactEmail") ?? ""),
    storeDescription: String(formData?.get("storeDescription") ?? ""),
    plannedProducts: String(formData?.get("plannedProducts") ?? ""),
    socialLinks,
  });
}

function hasChanges(
  form: HTMLFormElement | null,
  saved: SellerStoreValues,
  savedImage: string | null,
  next: {
    socialLinks: string[];
    imagePreview: string;
    imageFile: File | null;
  },
): boolean {
  if (next.imageFile !== null) return true;
  if (next.imagePreview !== (savedImage ?? "")) return true;

  const current = readFormValues(form, next.socialLinks);
  return JSON.stringify(current) !== JSON.stringify(saved);
}

export function SellerStoreInfoCard({
  initial,
  image,
  isPending,
}: SellerStoreInfoCardProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const saved = normalizeValues(initial);
  const savedImage = image;

  const [socialLinks, setSocialLinks] = useState<string[]>(
    () => saved.socialLinks,
  );
  const [imagePreview, setImagePreview] = useState(image ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter()
  function updateDirty(next: {
    socialLinks?: string[];
    imagePreview?: string;
    imageFile?: File | null;
  }) {
    setIsDirty(
      hasChanges(formRef.current, saved, savedImage, {
        socialLinks: next.socialLinks ?? socialLinks,
        imagePreview: next.imagePreview ?? imagePreview,
        imageFile: next.imageFile !== undefined ? next.imageFile : imageFile,
      }),
    );
  }

  function updateSocialLink(index: number, value: string) {
    const next = socialLinks.map((link, i) => (i === index ? value : link));
    setSocialLinks(next);
    updateDirty({ socialLinks: next });
  }

  function addSocialLink() {
    if (socialLinks.length >= MAX_SOCIAL_LINKS) return;
    const next = [...socialLinks, ""];
    setSocialLinks(next);
    updateDirty({ socialLinks: next });
  }

  function removeSocialLink(index: number) {
    const next = socialLinks.filter((_, i) => i !== index);
    setSocialLinks(next);
    updateDirty({ socialLinks: next });
  }

  function handleImageFile(file: File | null) {
    setImageFile(file);
    updateDirty({ imageFile: file });
  }

  function handleImagePreview(value: string) {
    setImagePreview(value);
    updateDirty({ imagePreview: value });
  }

  function handleReset() {
    formRef.current?.reset();
    setSocialLinks(saved.socialLinks);
    setImagePreview(savedImage ?? "");
    setImageFile(null);
    setIsDirty(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formValues = readFormValues(form, socialLinks);

    const result = sellerStoreInfoSchema.safeParse(formValues);
    if (!result.success) {
      toast.add({
        type: "error",
        description:
          result.error.issues[0]?.message ?? "Please check your store information.",
      });
      return;
    }

    const values: SellerStoreInfoValues = result.data;
    const changed: Partial<SellerStoreInfoValues> = {};

    if (values.storeName !== saved.storeName) {
      changed.storeName = values.storeName;
    }
    if (values.contactEmail !== saved.contactEmail) {
      changed.contactEmail = values.contactEmail;
    }
    if (values.storeDescription !== saved.storeDescription) {
      changed.storeDescription = values.storeDescription;
    }
    if (values.plannedProducts !== saved.plannedProducts) {
      changed.plannedProducts = values.plannedProducts;
    }
    if (
      JSON.stringify(values.socialLinks) !== JSON.stringify(saved.socialLinks)
    ) {
      changed.socialLinks = values.socialLinks;
    }

    setIsSaving(true);
    try {
      let nextImage: string | null | undefined;

      if (imageFile) {
        const uploadedUrl = await uploadImageToImgBB(imageFile);
        if (!uploadedUrl) {
          toast.add({
            type: "error",
            description: "Image upload failed. Please try again.",
          });
          return;
        }
        nextImage = uploadedUrl;
      } else if (imagePreview !== (savedImage ?? "")) {
        nextImage = imagePreview || null;
      }

      const payload = {
        ...changed,
        ...(nextImage !== undefined ? { image: nextImage } : {}),
      };


      const token = await getJwtTokenInClient();
      if (!token) {
        toast.add({
          type: "error",
          description: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const res = await fetcher(STORE_INFO_ENDPOINT, token, "POST", payload);
      const data = (await res.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!res.ok) {
        toast.add({
          type: "error",
          description: data?.message ?? "Failed to save store information.",
        });
        return;
      }

      toast.add({
        type: "success",
        title:"Store information submitted successfully",
        description: data?.message ?? "Please wait some moment to reviews. It will take upto 24 Hours",
      });
      router.refresh()
      setImageFile(null);
    } catch {
      toast.add({
        type: "error",
        description: "Something went wrong while saving store information.",
      });
    } finally {
      setIsSaving(false);
      
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={() => updateDirty({})}
      noValidate
    >
      <Card className="border-border/80">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Store className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle>Store Information</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="seller-store-photo">Store Image</FieldLabel>
              <ProfilePhotoUpload
                id="seller-store-photo"
                value={imagePreview}
                initials={getInitials(saved.storeName)}
                onChange={handleImagePreview}
                onFileSelect={handleImageFile}
                disabled={isSaving}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="seller-store-name">Store Name</FieldLabel>
                <Input
                  id="seller-store-name"
                  name="storeName"
                  defaultValue={saved.storeName}
                  placeholder="Your store name"
                  className="h-10"
                  minLength={2}
                  maxLength={80}
                  disabled={isSaving}
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seller-contact-email">
                  Store Contact Email
                </FieldLabel>
                <Input
                  id="seller-contact-email"
                  name="contactEmail"
                  type="email"
                  defaultValue={saved.contactEmail}
                  placeholder="store@example.com"
                  className="h-10"
                  maxLength={254}
                  disabled={isSaving}
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seller-store-description">
                  Store Description
                </FieldLabel>
                <Textarea
                  id="seller-store-description"
                  name="storeDescription"
                  defaultValue={saved.storeDescription}
                  placeholder="Describe your store and the products you sell."
                  rows={4}
                  minLength={20}
                  maxLength={1000}
                  disabled={isSaving}
                  required
                />
                <FieldDescription>20 to 1000 characters.</FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="seller-planned-products">
                  Planned Products
                </FieldLabel>
                <Textarea
                  id="seller-planned-products"
                  name="plannedProducts"
                  defaultValue={saved.plannedProducts}
                  placeholder="Tell Admin what you plan to sell."
                  rows={3}
                  minLength={10}
                  maxLength={500}
                  disabled={isSaving}
                  required
                />
                <FieldDescription>10 to 500 characters.</FieldDescription>
              </Field>

              <Field>
                <FieldLabel>Social Links</FieldLabel>
                {socialLinks.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {socialLinks.map((link, index) => (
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
                          disabled={isSaving}
                          aria-label={`Social link ${index + 1}`}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          disabled={isSaving}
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
                    disabled={isSaving || socialLinks.length >= MAX_SOCIAL_LINKS}
                    onClick={addSocialLink}
                    className="h-9"
                  >
                    <Plus data-icon="inline-start" aria-hidden="true" />
                    Add Link
                  </Button>
                </div>
                <FieldDescription>
                  Up to {MAX_SOCIAL_LINKS} http(s) links. {socialLinks.length}/
                  {MAX_SOCIAL_LINKS} added.
                </FieldDescription>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>

        {!isPending ? (
          <CardFooter className="flex flex-wrap items-center justify-end gap-2 border-t border-border/60 pt-4">
            <Button
              type="button"
              variant="ghost"
              disabled={isSaving}
              onClick={handleReset}
              className="h-10 px-4"
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Reset
            </Button>
            <Button
              type="submit"
              disabled={isSaving || !isDirty}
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
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </CardFooter>
        ) : null}
      </Card>
    </form>
  );
}
