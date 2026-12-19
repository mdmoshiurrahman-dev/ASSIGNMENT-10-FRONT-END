"use client"

import Link from "next/link"
import { useState } from "react"
import {
  CheckCircle2,
  Headphones,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const topics = [
  { value: "account", label: "Account & sign-in" },
  { value: "payment", label: "Payments & orders" },
  { value: "download", label: "Downloads & files" },
  { value: "selling", label: "Selling & payouts" },
  { value: "reviews", label: "Reviews & moderation" },
  { value: "other", label: "Other" },
]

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
]

const includeItems = [
  "The email address on your account",
  "Your Order ID or Transaction ID (for payment issues)",
  "What you expected vs. what actually happened",
  "Screenshots or error messages (optional)",
]

const quickLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Buyer dashboard", href: "/dashboard/buyer" },
  { label: "Seller dashboard", href: "/dashboard/seller" },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [topic, setTopic] = useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    console.log("Support ticket (UI only):", { ...data, topic })
    setSubmitted(true)
  }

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
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 -z-10 size-80 rounded-full bg-accent/30 blur-3xl"
          animate={{ y: [0, 24, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-24">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl"
          >
            Need help? We&apos;ve got you.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground"
          >
            Submit a support ticket and our team will get back to you within
            24–48 business hours.
          </motion.p>
        </div>
      </section>

      {/* Channels */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ icon: Icon, title, value, description }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 rounded-2xl border bg-card p-5 shadow-sm"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-0.5 text-sm font-medium text-primary">{value}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Form + checklist */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="shadow-lg">
                <CardHeader className="gap-1.5">
                  <CardTitle className="text-2xl">
                    Submit a support ticket
                  </CardTitle>
                  <CardDescription>
                    Tell us what happened and we&apos;ll take it from there.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {submitted ? (
                    <div className="flex flex-col items-center gap-3 py-8 text-center">
                      <span className="flex size-12 items-center justify-center rounded-full bg-chart-3/10 text-chart-3">
                        <CheckCircle2 className="size-6" />
                      </span>
                      <h3 className="text-lg font-semibold">Ticket received</h3>
                      <p className="max-w-sm text-sm text-muted-foreground">
                        Thanks for reaching out. We&apos;ll reply to your email
                        within 24–48 business hours. Keep your Order ID handy in
                        case we ask for it.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setSubmitted(false)}
                        className="mt-2"
                      >
                        Submit another
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <FieldGroup className="gap-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field>
                            <FieldLabel htmlFor="name">Name</FieldLabel>
                            <Input
                              id="name"
                              name="name"
                              placeholder="Jane Doe"
                              autoComplete="name"
                              required
                              className="h-10"
                            />
                          </Field>

                          <Field>
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="jane@example.com"
                              autoComplete="email"
                              required
                              className="h-10"
                            />
                          </Field>
                        </div>

                        <Field>
                          <FieldLabel htmlFor="topic">Topic</FieldLabel>
                          <Select
                            value={topic}
                            onValueChange={(v) => setTopic(v ?? "")}
                          >
                            <SelectTrigger className="h-10 w-full">
                              <SelectValue placeholder="Select a topic" />
                            </SelectTrigger>
                            <SelectContent>
                              {topics.map((t) => (
                                <SelectItem key={t.value} value={t.value}>
                                  {t.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <input type="hidden" name="topic" value={topic} />
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="orderId">
                            Order / Transaction ID{" "}
                            <span className="text-muted-foreground font-normal">
                              (optional)
                            </span>
                          </FieldLabel>
                          <Input
                            id="orderId"
                            name="orderId"
                            placeholder="e.g. ORD-12345 or tranId"
                            className="h-10"
                          />
                          <FieldDescription>
                            Include this for payment or download issues.
                          </FieldDescription>
                        </Field>

                        <Field>
                          <FieldLabel htmlFor="message">Message</FieldLabel>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder="Describe what happened, what you expected, and any error messages you saw."
                            required
                            rows={5}
                          />
                        </Field>

                        <Button type="submit" className="h-10 w-full">
                          Submit ticket
                        </Button>
                      </FieldGroup>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Checklist + links */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6"
            >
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
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
