import { Card, CardContent } from "@/components/ui/card";

import { ProductsEmptyIllustration } from "../products-empty-illustration";
import { ProductDetailRetryButton } from "./product-detail-retry-button";
import { BackButton } from "../../users/back-to-users-button";

type ProductDetailFallbackProps = {
  variant: "not-found" | "error";
  title: string;
  message: string;
};

export function ProductDetailFallback({
  variant,
  title,
  message,
}: ProductDetailFallbackProps) {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="" />

      <Card>
        <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:py-16">
          <ProductsEmptyIllustration />
          <div className="flex max-w-md flex-col gap-1.5">
            <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {message}
            </p>
          </div>
          {variant === "error" ? (
            <ProductDetailRetryButton />
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
