import { z } from "zod";

import { sellerApplicationSchema } from "@/components/dashboard/buyer/application/seller-application-schema";

export const sellerStoreInfoSchema = sellerApplicationSchema.omit({
  termsAccepted: true,
});

export type SellerStoreInfoValues = z.infer<typeof sellerStoreInfoSchema>;
