"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { Spinner } from "@/components/ui/spinner";

type DownloadSectionProps = {
  orderId: string;
};

type DownloadApiResponse = {
  success?: boolean;
  message?: string;
  data?: {
    url?: string;
  };
};

export function DownloadSection({ orderId }: DownloadSectionProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  async function startDownload() {
    setIsDownloading(true);
    try {
      const token = await getJwtTokenInClient();
      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/downloads`,
        token,
        "POST",
        { orderId },
      );
      const result = (await res
        .json()
        .catch(() => null)) as DownloadApiResponse | null;

      const downloadUrl = result?.data?.url;
      if (!res.ok || !result?.success || !downloadUrl) {
        toast.add({
          type: "error",
          description: result?.message || "Failed to start download.",
        });
        return;
      }

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      link.remove();

      toast.add({
        type: "success",
        description: "Download will be start soon",
      });
    } catch (error) {
      console.error("Failed to start download:", error);
      toast.add({
        type: "error",
        description: "Failed to start download.",
      });
    } finally {
      setIsDownloading(false);
    }
  }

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
              Download your purchased files securely.
            </p>
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={startDownload}
          disabled={isDownloading}
          className="h-10 rounded-xl px-4 font-semibold"
        >
          {isDownloading ? (
            <Spinner className="" aria-hidden="true" />
          ) : (
            <Download aria-hidden="true" />
          )}
          Download
        </Button>
      </div>
    </section>
  );
}
