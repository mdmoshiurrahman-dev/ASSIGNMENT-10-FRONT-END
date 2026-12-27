import Link from "next/link";
import { CheckCircle2, Headphones, Mail, ShieldCheck } from "lucide-react";

import { SupportTicketForm } from "@/components/(public)/support/support-ticket-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const channels = [
  {
    icon: Mail,
    title: "Email support",
    value: "support@pixelmart.com",
    description: "We reply within 24–48 business hours.",
  },
  {
    icon: Headphones,
    title: "Support hours",
    value: "Mon–Fri, 9am–6pm",
    description: "Weekend tickets are handled the next business day.",
  },
  {
    icon: ShieldCheck,
    title: "Secure triage",
    value: "Identity verified",
    description: "We confirm your account before discussing order details.",
  },
];

const includeItems = [
  "The email address on your account",
  "Your Order ID or Transaction ID (for payment issues)",
  "What you expected vs. what actually happened",
  "Screenshots or error messages (optional)",
];

const quickLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Buyer dashboard", href: "/dashboard/buyer" },
  { label: "Seller dashboard", href: "/dashboard/seller" },
];

export default function ContactPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] opacity-40"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 -z-10 size-80 rounded-full bg-accent/30 opacity-60 blur-3xl"
        />

        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-24">
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
            Need help? We&apos;ve got you.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Submit a support ticket and our team will get back to you within
            24–48 business hours.
          </p>
        </div>
      </section>

      {/* Channels */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ icon: Icon, title, value, description }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border bg-card p-5 shadow-sm"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-0.5 text-sm font-medium text-primary">
                  {value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Form + checklist */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <SupportTicketForm />

            <div className="flex flex-col gap-6">
              <Card>
                <CardHeader className="gap-1.5">
                  <CardTitle className="text-lg">What to include</CardTitle>
                  <CardDescription>
                    Helps us resolve your ticket faster.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {includeItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="gap-1.5">
                  <CardTitle className="text-lg">Quick links</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {quickLinks.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="gap-1.5">
                  <CardTitle className="text-lg">Before you contact us</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <p>
                    For payment issues, our system verifies every transaction
                    server-side before unlocking downloads. If your order shows
                    as pending, give it a few minutes and check your payment
                    status in your dashboard first.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
