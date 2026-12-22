import { AlertCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { BackToApplicationsButton } from "./back-to-applications-button";

type ApplicationDetailErrorProps = {
  title: string;
  message: string;
};

export function ApplicationDetailError({
  title,
  message,
}: ApplicationDetailErrorProps) {
  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackToApplicationsButton />

      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
          <AlertCircle
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <h1 className="text-lg font-semibold">{title}</h1>
          <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
        </CardContent>
      </Card>
    </div>
  );
}
