import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TriangleAlert,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type PaymentFailedPageProps = {
  searchParams: Promise<{ productId?: string | string[] }>;
};

const objectIdPattern = /^[a-f\d]{24}$/i;

export const metadata: Metadata = {
  title: "Payment Failed | PixelMart",
  description: "Your PixelMart payment could not be completed.",
};

export default async function PaymentFailedPage({
  searchParams,
}: PaymentFailedPageProps) {
  const params = await searchParams;
  const productId =
    typeof params.productId === "string" ? params.productId.trim() : "";
  const hasRetryProduct = objectIdPattern.test(productId);
  const retryHref = hasRetryProduct ? `/explore/${productId}` : "/explore";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 sm:px-6">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-rose-400/20 blur-3xl dark:bg-rose-500/10" />
        <div className="absolute -bottom-40 -left-24 size-96 rounded-full bg-red-400/15 blur-3xl dark:bg-red-500/10" />
        <div className="absolute top-1/3 -right-24 size-80 rounded-full bg-orange-300/15 blur-3xl dark:bg-orange-500/10" />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-background/20 to-background/80" />
      </div>

      <section className="relative z-10 w-full max-w-2xl">
        <div className="rounded-[2rem] border border-border/70 bg-card/80 p-8 text-center shadow-2xl shadow-rose-500/10 backdrop-blur-xl sm:p-12">
          <div className="relative mx-auto flex size-28 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-rose-500/10" />
            <span className="absolute inset-2 rounded-full border border-rose-500/20" />
            <span className="relative flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-red-600 text-white shadow-lg shadow-rose-500/30">
              <TriangleAlert
                className="size-8"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </span>
          </div>

          <span className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-300">
            <X className="size-3.5" aria-hidden="true" />
            Payment unsuccessful
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Payment failed
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            We couldn&apos;t complete your payment. You have not been charged —
            if you see a pending charge, your bank will release it
            automatically.
          </p>

          <div className="mx-auto mt-7 grid max-w-lg gap-2 rounded-2xl border border-border/70 bg-muted/30 p-3 text-left sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl px-2 py-1.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium whitespace-nowrap text-foreground">
                No charge made
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl px-2 py-1.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <TriangleAlert className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium whitespace-nowrap text-foreground">
                Order failed
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl px-2 py-1.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <RotateCcw className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium whitespace-nowrap text-foreground">
                Safe to retry
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href={retryHref} />}
              className="h-12 gap-2 rounded-2xl px-7 text-sm font-semibold shadow-lg shadow-primary/25"
            >
              {hasRetryProduct ? (
                <RotateCcw aria-hidden="true" />
              ) : (
                <ArrowLeft aria-hidden="true" />
              )}
              {hasRetryProduct ? "Try Again" : "Back to Explore"}
            </Button>

            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<Link href="/dashboard/buyer/purchases" />}
              className="h-12 gap-2 rounded-2xl px-7 text-sm font-semibold"
            >
              <ShoppingBag aria-hidden="true" />
              Go to My Bookings
            </Button>
          </div>

          <p className="mt-7 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Secure checkout by PixelMart
          </p>
        </div>
      </section>
    </main>
  );
}
