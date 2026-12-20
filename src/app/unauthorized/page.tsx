import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Home, LogIn, ShieldAlert } from "lucide-react";

import { Brand } from "@/components/(public)/nav/brand";
import { ThemeToggle } from "@/components/(public)/nav/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Unauthorized | PixelMart",
  description: "You do not have permission to access this page.",
};

export default function UnauthorizedPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -right-24 size-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 size-96 rounded-full bg-accent/60 blur-3xl dark:bg-accent/20" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Brand />
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Cartoon illustration */}
          <div className="flex justify-center lg:order-last">
            <div className="relative w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-primary/15 blur-3xl"
              />
              <div className="relative rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-xl shadow-primary/5 backdrop-blur-sm sm:p-8">
                <Image
                  src="/Chibi_Boy_Stop_Sign_Sticker.png"
                  alt="Cartoon boy holding up his hand and a stop sign"
                  width={1278}
                  height={1230}
                  priority
                  sizes="(min-width: 1024px) 448px, (min-width: 640px) 384px, 90vw"
                  className="mx-auto h-auto w-full max-w-sm"
                />
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-destructive/20 bg-destructive/10 px-3 py-1 text-xs font-semibold tracking-wider text-destructive uppercase">
              <ShieldAlert className="size-3.5" aria-hidden="true" />
              403 &middot; Unauthorized
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Hold it right there!
            </h1>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              You don&apos;t have permission to access this page. This area is
              reserved for a different account role.
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              If you think this is a mistake, sign in with the right account or
              head back to safety.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 gap-2 px-5 text-sm",
                )}
              >
                <Home className="size-4" aria-hidden="true" />
                Back to home
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3 text-sm lg:justify-start">
              <Link
                href="/explore"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Explore products
              </Link>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <Link
                href="/support"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
