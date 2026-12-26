import { Download, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";

export function DownloadSection() {
  return (
    <section
      aria-labelledby="download-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Download className="size-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2
              id="download-heading"
              className="text-base font-semibold tracking-tight sm:text-lg"
            >
              Download files
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Your secure download will be available here soon.
            </p>
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          disabled
          className="h-10 rounded-xl px-4 font-semibold"
        >
          <Download aria-hidden="true" />
          Download
        </Button>
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="size-3.5 shrink-0" aria-hidden="true" />
        Download is not active yet.
      </p>
    </section>
  );
}
