"use client";

import Link from "next/link";
import { ExternalLink, Save } from "lucide-react";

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
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export type SellerStoreInfoValues = {
  storeName: string;
  contactEmail: string;
  storeDescription: string;
};

type SellerStoreInfoCardProps = {
  values: SellerStoreInfoValues;
  publicProfileHref?: string;
  onChange: (values: SellerStoreInfoValues) => void;
  onSave: () => void;
};

export function SellerStoreInfoCard({
  values,
  publicProfileHref,
  onChange,
  onSave,
}: SellerStoreInfoCardProps) {
  function updateField<K extends keyof SellerStoreInfoValues>(
    field: K,
    value: SellerStoreInfoValues[K],
  ) {
    onChange({ ...values, [field]: value });
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Store Information</CardTitle>
          <CardDescription>
            These details appear on your public Seller profile.
          </CardDescription>

          {publicProfileHref ? (
            <CardAction>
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
            </CardAction>
          ) : null}
        </CardHeader>

        <CardContent>
          <FieldGroup>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="seller-store-name">Store Name</FieldLabel>
                <Input
                  id="seller-store-name"
                  value={values.storeName}
                  onChange={(event) =>
                    updateField("storeName", event.target.value)
                  }
                  placeholder="Your store name"
                  className="h-10"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="seller-contact-email">
                  Store Contact Email
                </FieldLabel>
                <Input
                  id="seller-contact-email"
                  type="email"
                  value={values.contactEmail}
                  onChange={(event) =>
                    updateField("contactEmail", event.target.value)
                  }
                  placeholder="store@example.com"
                  className="h-10"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="seller-store-description">
                Store Description
              </FieldLabel>
              <Textarea
                id="seller-store-description"
                value={values.storeDescription}
                onChange={(event) =>
                  updateField("storeDescription", event.target.value)
                }
                placeholder="Describe your store and the products you sell."
                rows={4}
                maxLength={500}
              />
              <FieldDescription>
                {values.storeDescription.length}/500 characters
              </FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>

        <CardFooter className="justify-end">
          <Button type="submit" className="h-10 px-4">
            <Save data-icon="inline-start" aria-hidden="true" />
            Save Store Info
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
