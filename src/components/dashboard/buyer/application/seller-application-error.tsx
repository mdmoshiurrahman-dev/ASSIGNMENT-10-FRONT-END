"use client";

import { useRouter } from "next/navigation";
import { AlertCircle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function SellerApplicationError() {
  const router = useRouter();

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
        <AlertCircle
          className="size-8 text-muted-foreground"
          aria-hidden="true"
        />
        <h1 className="text-lg font-semibold">Could not load your application</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Something went wrong while loading your Seller application. Please
          try again.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => router.refresh()}
          className="mt-2"
        >
          <RotateCcw data-icon="inline-start" aria-hidden="true" />
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}
