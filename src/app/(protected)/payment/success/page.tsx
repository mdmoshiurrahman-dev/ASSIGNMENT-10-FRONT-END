import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSessionFormServer } from "@/lib/getSessionFormServer";

export const metadata: Metadata = {
  title: "Payment Successful | PixelMart",
  description: "Your PixelMart payment has been verified successfully.",
};

export default async function PaymentSuccessPage() {
  const session = await getSessionFormServer()
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 sm:px-6">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl dark:bg-primary/10" />
        <div className="absolute -bottom-40 -left-24 size-96 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />
        <div className="absolute top-1/3 -right-24 size-80 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/10" />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-background/20 to-background/80" />
      </div>

      <section className="relative z-10 w-full max-w-lg">
        <div className="rounded-[2rem] border border-border/70 bg-card/80 p-8 text-center shadow-2xl shadow-primary/10 backdrop-blur-xl sm:p-12">
          <div className="relative mx-auto flex size-28 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-emerald-500/10" />
            <span className="absolute inset-2 rounded-full border border-emerald-500/20" />
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/10" />
            <span className="relative flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/30">
              <Check className="size-8" strokeWidth={3} aria-hidden="true" />
            </span>
          </div>

          <span className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Payment verified
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Payment successful
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
            Your order is confirmed. Head to your dashboard to find your
            bookings and digital products.
          </p>

          <div className="mt-8">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href={`/dashboard/${session?.user.role}/purchases`} />}
              className="h-12 w-full gap-2 rounded-2xl px-7 text-sm font-semibold shadow-lg shadow-primary/25 sm:w-auto"
            >
              Go to My Bookings
              <ArrowRight aria-hidden="true" />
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
