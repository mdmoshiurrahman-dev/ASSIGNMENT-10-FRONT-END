"use client";

import { RotateCcw, Save } from "lucide-react";
import { useRef, useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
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
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

export type SellerPersonalInfo = {
  name: string;
  phone: string;
};

type FieldErrors = Partial<Record<keyof SellerPersonalInfo, string>>;

const PERSONAL_INFO_ENDPOINT = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/personal-info`;
const PHONE_PATTERN = /^01\d{9}$/;

type SellerPersonalInfoCardProps = {
  initial: SellerPersonalInfo;
};

export function SellerPersonalInfoCard({
  initial,
}: SellerPersonalInfoCardProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  function handleReset() {
    formRef.current?.reset();
    setErrors({});

  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const trimmedName = String(formData.get("name") ?? "").trim();
    const trimmedPhone = String(formData.get("phone") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (!trimmedName) {
      nextErrors.name = "Full name is required.";
    } else if (trimmedName.length > 100) {
      nextErrors.name = "Name must be 100 characters or less.";
    }
    if (trimmedPhone && !PHONE_PATTERN.test(trimmedPhone)) {
      nextErrors.phone = "Enter a valid phone number";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSaving(true);
    try {
      const token = await getJwtTokenInClient();
     

      const res = await fetcher(PERSONAL_INFO_ENDPOINT, token, "PATCH", {
        name: trimmedName,
        ...(trimmedPhone ? { phone: trimmedPhone } : {}),
      });
      const result = await res.json().catch(() => null);

      if (!res.ok) {
        toast.add({
          type: "error",
          description:
            result?.message ?? "Failed to save your personal information.",
        });
        return;
      }
      toast.add({
        type: "success",
        description: "Your personal information has been saved.",
      });
    } catch {
      toast.add({
        type: "error",
        description:
          "Something went wrong while saving your personal information.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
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
              <Field data-invalid={errors.name ? true : undefined}>
                <FieldLabel htmlFor="seller-name">Full Name</FieldLabel>
                <Input
                  id="seller-name"
                  name="name"
                  defaultValue={initial.name}
                  onChange={() =>
                    setErrors((current) => ({ ...current, name: undefined }))
                  }
                  placeholder="Your full name"
                  className="h-10"
                  maxLength={100}
                  disabled={isSaving}
                  aria-invalid={errors.name ? true : undefined}
                  required
                />
                <FieldError
                  errors={errors.name ? [{ message: errors.name }] : undefined}
                />
              </Field>

              <Field data-invalid={errors.phone ? true : undefined}>
                <FieldLabel htmlFor="seller-phone">Phone</FieldLabel>
                <Input
                  id="seller-phone"
                  name="phone"
                  type="tel"
                  maxLength={11}
                  inputMode="numeric"
                  defaultValue={initial.phone}
                  onChange={() =>
                    setErrors((current) => ({ ...current, phone: undefined }))
                  }
                  placeholder="01XXXXXXXXX"
                  className="h-10"
                  disabled={isSaving}
                  aria-invalid={errors.phone ? true : undefined}
                />
                {errors.phone ? (
                  <FieldError errors={[{ message: errors.phone }]} />
                ) : (
                  <FieldDescription className="text-zinc-700 font-mono dark:text-zinc-100">
                    Used for order updates only. Not shown publicly.
                  </FieldDescription>
                )}
              </Field>
            </div>
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
          <div className="flex justify-end w-full gap-2">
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
            <Button type="submit" disabled={isSaving} className="h-10 px-4">
              <Save data-icon="inline-start" aria-hidden="true" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}
