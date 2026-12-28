import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SellerSaleDetailsNotFound() {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <Card>
        <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="flex max-w-md flex-col gap-1.5">
            <h1 className="text-lg font-semibold tracking-tight">
              Sale not found
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              This sale does not exist, is not paid, or is not yours.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href="/dashboard/seller/sales" />}
            className="rounded-lg"
          >
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            Back to Sales
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
