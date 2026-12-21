"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  sellerApplicationSchema,
  type SellerApplicationFormValues,
} from "./seller-application-schema";
import { SellerApplicationStatusBadge } from "./seller-application-status-badge";

type SaveApplicationResponse = {
  success?: boolean;
  message?: string;
};

type RejectedApplicationProps = {
  application: SellerApplication;
};

export function RejectedApplication({
  application,
}: RejectedApplicationProps) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SellerApplicationFormValues>({
    resolver: zodResolver(sellerApplicationSchema),
    defaultValues: {
      storeName: application.storeName,
      storeDescription: application.storeDescription,
      portfolioOrWebsite: application.portfolioOrWebsite ?? "",
    },
  });

  async function handleResubmit(values: SellerApplicationFormValues) {
    try {
      const token = await getJwtTokenInClient();

      if (!token) {
        setError("root", {
          message: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller-applications/${encodeURIComponent(application.userId)}`,
        token,
        "PATCH",
        values,
      );

      const data = (await res.json().catch(() => null)) as
        | SaveApplicationResponse
        | null;

      if (!res.ok || !data?.success) {
        setError("root", {
          message: data?.message || "Failed to submit your application again.",
        });
        return;
      }

      toast.add({
        type: "success",
        description: "Your Seller application was submitted again.",
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to resubmit Seller application:", error);
      setError("root", {
        message: "Failed to submit your application. Please try again.",
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Seller Application</CardTitle>
            <CardDescription>
              Fix this and submit again.
            </CardDescription>
          </div>
          <SellerApplicationStatusBadge status="rejected" />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div
          role="alert"
          className="flex flex-col gap-1 rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2.5 text-sm text-destructive dark:bg-destructive/20"
        >
          <p className="font-medium">
            Your Seller application was rejected by an Admin.
          </p>
          <p>
            {application.rejectionReason
              ? `Reason: ${application.rejectionReason}`
              : "No reason was given."}
          </p>
        </div>

        <form onSubmit={handleSubmit(handleResubmit)} noValidate>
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
              <FieldLabel htmlFor="storeDescription">
                Store Description *
              </FieldLabel>
              <Textarea
                id="storeDescription"
                placeholder="Tell us what you sell and how your store works."
                rows={5}
                aria-invalid={!!errors.storeDescription}
                {...register("storeDescription")}
              />
              <FieldError errors={[errors.storeDescription]} />
            </Field>

            <Field data-invalid={!!errors.portfolioOrWebsite}>
              <FieldLabel htmlFor="portfolioOrWebsite">
                Portfolio or Website
              </FieldLabel>
              <Input
                id="portfolioOrWebsite"
                type="url"
                placeholder="https://example.com"
                className="h-10"
                aria-invalid={!!errors.portfolioOrWebsite}
                {...register("portfolioOrWebsite")}
              />
              <FieldError errors={[errors.portfolioOrWebsite]} />
            </Field>

            {errors.root?.message && (
              <p className="text-sm text-destructive" role="alert">
                {errors.root.message}
              </p>
            )}

            <Button
              type="submit"
              className="h-10 w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? <Spinner /> : "Submit again"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
