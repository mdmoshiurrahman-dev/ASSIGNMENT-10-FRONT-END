"use client";

import { Loader2, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SellerProfileError() {
  const router = useRouter();
  const [isRetrying, startTransition] = useTransition();

  function handleRetry() {
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
          Profile
        </h1>
      </div>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle>Could not load your profile</CardTitle>
          <CardDescription>
            We could not load your profile and store information. Please try
            again.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Button
            type="button"
            onClick={handleRetry}
            disabled={isRetrying}
            className="h-10 px-4"
          >
            {isRetrying ? (
              <Loader2
                className="animate-spin"
                data-icon="inline-start"
                aria-hidden="true"
              />
            ) : (
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
            )}
            {isRetrying ? "Retrying..." : "Retry"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
