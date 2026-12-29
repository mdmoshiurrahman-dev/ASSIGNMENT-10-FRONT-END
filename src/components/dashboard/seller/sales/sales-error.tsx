"use client";

import { TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type SalesErrorProps = {
  message: string;
};

export function SalesError({ message }: SalesErrorProps) {
  const router = useRouter();

  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <TriangleAlert className="size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">Unable to load sales</h2>
          <p className="max-w-sm text-sm break-words text-muted-foreground">
            {message}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.refresh()}
        >
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}
