import { z } from "zod";

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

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
  portfolioOrWebsite: z
    .string()
    .trim()
    .max(200, "Portfolio or website must be 200 characters or less.")
    .refine(
      (value) => value === "" || isHttpUrl(value),
      "Enter a valid URL that starts with http:// or https://.",
    ),
});

export type SellerApplicationFormValues = z.infer<
  typeof sellerApplicationSchema
>;
