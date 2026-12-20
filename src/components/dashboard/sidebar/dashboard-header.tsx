"use client";

import Link from "next/link";

import { Store } from "lucide-react";

import { ThemeToggle } from "@/components/(public)/nav/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-md md:px-6">
      <SidebarTrigger
        aria-label="Toggle sidebar"
        title="Toggle sidebar (Ctrl+B)"
        className="-ml-1.5 text-muted-foreground hover:text-foreground"
      />
      <div className="flex items-center gap-1.5">
        <Link
          href="/"
          aria-label="Back to storefront"
          title="Back to storefront"
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon-sm" }),
            "text-muted-foreground hover:text-foreground",
          )}
        >
          <Store />
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
