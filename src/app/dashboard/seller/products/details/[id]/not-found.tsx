import Link from "next/link";
import { PackageOpen } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function SellerProductDetailsNotFound() {
  return (
    <div className="flex flex-1 items-center justify-center p-4 md:p-6">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <PackageOpen className="size-7" aria-hidden="true" />
          </span>

          <div className="flex flex-col gap-1.5">
            <h1 className="text-lg font-semibold tracking-tight">
              Product not found
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              This product does not exist or is no longer available in your
              listings.
            </p>
          </div>

          <Link
            href="/dashboard/seller/products"
            className={cn(buttonVariants({ size: "sm" }), "cursor-pointer")}
          >
            Back to My Products
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
