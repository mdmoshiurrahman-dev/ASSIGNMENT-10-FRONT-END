"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import type { SellerApplication } from "@/types";

import {
  MAX_SOCIAL_LINKS,
  sellerApplicationSchema,
  type SellerApplicationFormValues,
} from "./seller-application-schema";

type SaveApplicationResponse = {
  success?: boolean;
  message?: string;
};

export type SellerApplicationFormMode = "submit" | "update";

type SellerApplicationFormProps = {
  mode: SellerApplicationFormMode;
  application?: SellerApplication;
  submitLabel?: string;
};

export function SellerApplicationForm({
  mode,
  application,
  submitLabel,
}: SellerApplicationFormProps) {
  const router = useRouter();
  const isUpdate = mode === "update";
  const [cancelOpen, setCancelOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SellerApplicationFormValues>({
    resolver: zodResolver(sellerApplicationSchema),
    defaultValues: {
      storeName: isUpdate ? application?.storeName : "",
      storeDescription: isUpdate ? application?.storeDescription : "",
      contactEmail: isUpdate ? application?.contactEmail : "",
      plannedProducts: isUpdate ? application?.plannedProducts : "",
      socialLinks:
        application?.socialLinks && application.socialLinks.length > 0
          ? application.socialLinks
          : [""],
      termsAccepted: application?.termsAccepted ?? false,
    },
  });

  const socialLinks = watch("socialLinks");

  function addSocialLink() {
    if (socialLinks.length >= MAX_SOCIAL_LINKS) {
      return;
    }
    setValue("socialLinks", [...socialLinks, ""], { shouldDirty: true });
  }

  function removeSocialLink(index: number) {
    const next = socialLinks.filter((_, itemIndex) => itemIndex !== index);
    setValue("socialLinks", next.length > 0 ? next : [""], {
      shouldDirty: true,
    });
  }

  async function handleSave(values: SellerApplicationFormValues) {
    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        setError("root", {
          message: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const baseUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller-applications`;
      const usePatch = isUpdate && application;
      const url = usePatch
        ? `${baseUrl}/${encodeURIComponent(application.userId)}`
        : baseUrl;

      const res = await fetcher(url, token, usePatch ? "PATCH" : "POST", values);

      const data = (await res.json().catch(() => null)) as
        | SaveApplicationResponse
        | null;

      if (!res.ok || !data?.success) {
        setError("root", {
          message:
            data?.message ||
            (isUpdate
              ? "Failed to update your application."
              : "Failed to submit your application."),
        });
        return;
      }

      toast.add({
        type: "success",
        description: isUpdate
          ? "Your Seller application was updated."
          : "Your Seller application was submitted.",
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to save Seller application:", error);
      setError("root", {
        message: isUpdate
          ? "Failed to update your application. Please try again."
          : "Failed to submit your application. Please try again.",
      });
    }
  }

  async function handleCancelApplication() {
    if (!application) {
      return;
    }

    setIsCancelling(true);
    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        setError("root", {
          message: "Your session has expired. Please sign in again.",
        });
        setCancelOpen(false);
        return;
      }

      const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller-applications/${encodeURIComponent(application.userId)}`;
      const res = await fetcher(url, token, "DELETE");

      const data = (await res.json().catch(() => null)) as
        | SaveApplicationResponse
        | null;

      if (!res.ok || !data?.success) {
        setError("root", {
          message: data?.message || "Failed to cancel your application.",
        });
        setCancelOpen(false);
        return;
      }

      toast.add({
        type: "success",
        description: "Your Seller application was cancelled.",
      });
      setCancelOpen(false);
      router.refresh();
    } catch (error) {
      console.error("Failed to cancel Seller application:", error);
      setError("root", {
        message: "Failed to cancel your application. Please try again.",
      });
      setCancelOpen(false);
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(handleSave)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.storeName}>
          <FieldLabel htmlFor="storeName">Store Name *</FieldLabel>
          <Input
            id="storeName"
            placeholder="Your store name"
            className="h-10"
            aria-invalid={!!errors.storeName}
            {...register("storeName")}
          />
          <FieldError errors={[errors.storeName]} />
        </Field>

        <Field data-invalid={!!errors.storeDescription}>
          <FieldLabel htmlFor="storeDescription">Store Description *</FieldLabel>
          <Textarea
            id="storeDescription"
            placeholder="Tell us about your store and how it works."
            rows={5}
            aria-invalid={!!errors.storeDescription}
            {...register("storeDescription")}
          />
          <FieldError errors={[errors.storeDescription]} />
        </Field>

        <Field data-invalid={!!errors.contactEmail}>
          <FieldLabel htmlFor="contactEmail">Store Contact Email *</FieldLabel>
          <Input
            id="contactEmail"
            type="email"
            placeholder="store@example.com"
            className="h-10"
            aria-invalid={!!errors.contactEmail}
            {...register("contactEmail")}
          />
          <FieldError errors={[errors.contactEmail]} />
        </Field>

        <Field data-invalid={!!errors.plannedProducts}>
          <FieldLabel htmlFor="plannedProducts">
            What You Plan to Sell *
          </FieldLabel>
          <Textarea
            id="plannedProducts"
            placeholder="Describe the products you plan to sell, for example UI kits, e-books, or templates."
            rows={4}
            aria-invalid={!!errors.plannedProducts}
            {...register("plannedProducts")}
          />
          <FieldError errors={[errors.plannedProducts]} />
        </Field>
        <Field data-invalid={!!errors.socialLinks}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel>Social Links</FieldLabel>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addSocialLink}
              disabled={socialLinks.length >= MAX_SOCIAL_LINKS}
            >
              <Plus data-icon="inline-start" aria-hidden="true" />
              Add link
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            {socialLinks.map((_, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="flex flex-1 flex-col gap-1.5">
                  <Input
                    id={`socialLinks.${index}`}
                    type="url"
                    placeholder="https://instagram.com/yourstore"
                    className="h-10"
                    aria-label={`Social link ${index + 1}`}
                    aria-invalid={!!errors.socialLinks?.[index]}
                    {...register(`socialLinks.${index}`)}
                  />
                  <FieldError errors={[errors.socialLinks?.[index]]} />
                </div>

                {socialLinks.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeSocialLink(index)}
                    aria-label={`Remove social link ${index + 1}`}
                    className="h-10 w-10"
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          <FieldError errors={[errors.socialLinks]} />
        </Field>

        <Field data-invalid={!!errors.termsAccepted}>
          <Controller
            control={control}
            name="termsAccepted"
            render={({ field }) => (
              <div className="flex items-center gap-2">
                <Checkbox
                  id="termsAccepted"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  onBlur={field.onBlur}
                  aria-invalid={!!errors.termsAccepted}
                />
                <FieldLabel htmlFor="termsAccepted" className="font-normal">
                  I agree to the Terms and Conditions and Privacy Policy. *
                </FieldLabel>
              </div>
            )}
          />
          <FieldError errors={[errors.termsAccepted]} />
        </Field>

        {errors.root?.message && (
          <p className="text-sm text-destructive" role="alert">
            {errors.root.message}
          </p>
        )}

        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          {isUpdate && application && (
            <AlertDialog open={cancelOpen} onOpenChange={setCancelOpen}>
              <AlertDialogTrigger
                render={
                  <Button
                    type="button"
                    variant="destructive"
                    className="h-10 sm:w-fit"
                    disabled={isSubmitting || isCancelling}
                  />
                }
              >
                Cancel application
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel your application?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This deletes your Seller application. You cannot get it
                    back. You can submit a new application later.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={isCancelling}>
                    Keep application
                  </AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    disabled={isCancelling}
                    onClick={handleCancelApplication}
                  >
                    {isCancelling ? <Spinner /> : "Yes, cancel application"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}

          <Button
            type="submit"
            className="h-10 flex-1"
            disabled={isSubmitting || isCancelling}
          >
            {isSubmitting ? (
              <Spinner />
            ) : (
              submitLabel ??
              (isUpdate ? "Update application" : "Submit application")
            )}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
