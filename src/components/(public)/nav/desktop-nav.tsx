"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { navLinks } from "./nav-links";
import { useSession } from "@/lib/auth-client";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname();
  const session = useSession();
  return (
    <nav
      aria-label="Primary"
      className="hidden md:flex md:items-center md:gap-1"
    >
      {navLinks.map((link) => {
        const active = isActivePath(pathname, link.href);
        if (link.href === "/dashboard") {
          if (!session.data?.user) {
            return;
          }
        }
        return (
          <Link
            key={link.href}
            href={
              link.href === "/dashboard"
                ? `/dashboard/${(session.data?.user as unknown as { role?: string } | undefined)?.role ?? ""}`
                : link.href
            }
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative rounded-lg px-3 py-2 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId="active-nav-pill"
                className="absolute inset-0 rounded-lg bg-primary/10 ring-1 ring-primary/15"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
