import { z } from "zod";

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export const MAX_SOCIAL_LINKS = 5;

export const sellerApplicationSchema = z.object({
  storeName: z
    .string()
    .trim()
    .min(2, "Store name must be at least 2 characters.")
    .max(80, "Store name must be 80 characters or less."),
  storeDescription: z
    .string()
    .trim()
    .min(20, "Store description must be at least 20 characters.")
    .max(1000, "Store description must be 1000 characters or less."),
  contactEmail: z
    .string()
    .trim()
    .min(1, "Contact email is required.")
    .max(254, "Contact email must be 254 characters or less.")
    .refine(isEmail, "Enter a valid contact email."),
  plannedProducts: z
    .string()
    .trim()
    .min(10, "Tell us what you plan to sell (at least 10 characters).")
    .max(500, "What you plan to sell must be 500 characters or less."),
  socialLinks: z
    .array(
      z
        .string()
        .trim()
        .max(200, "Social link must be 200 characters or less.")
        .refine(
          (value) => value === "" || isHttpUrl(value),
          "Enter a valid URL that starts with http:// or https://.",
        ),
    )
    .max(MAX_SOCIAL_LINKS, `Add up to ${MAX_SOCIAL_LINKS} social links.`)
    .transform((links) => links.filter((link) => link !== "")),
  termsAccepted: z
    .boolean()
    .refine(
      (value) => value === true,
      "You must accept the terms and conditions.",
    ),
});

export type SellerApplicationFormValues = z.infer<
  typeof sellerApplicationSchema
>;
