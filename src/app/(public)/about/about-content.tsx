"use client"

import {
  Blocks,
  CheckCircle2,
  Compass,
  Download,
  FileCode2,
  Gem,
  LayoutTemplate,
  Library,
  MonitorPlay,
  Palette,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Wallet,
} from "lucide-react"
import { motion, type Variants } from "motion/react"

import { Button } from "@/components/ui/button"

/* -------------------------------------------------------------------------- */
/*  Animation primitives                                                       */
/* -------------------------------------------------------------------------- */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Content                                                                    */
/* -------------------------------------------------------------------------- */

const offerings = [
  {
    icon: Store,
    title: "Multi-vendor marketplace",
    description:
      "Independent creators list, price and sell digital products from one trusted storefront.",
  },
  {
    icon: Rocket,
    title: "Creator empowerment",
    description:
      "Buyers apply to become Sellers, submit products for review and track their earnings.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & moderation",
    description:
      "Every product is Admin-approved, and reviews come only from verified buyers.",
  },
  {
    icon: Sparkles,
    title: "Intelligent discovery",
    description:
      "Fast search, filters and AI-assisted recommendations help you find the right asset.",
  },
]

const steps = [
  {
    icon: Compass,
    title: "Discover",
    description:
      "Explore approved templates, kits and assets with search, filters and AI suggestions.",
  },
  {
    icon: Wallet,
    title: "Purchase securely",
    description:
      "Checkout is priced server-side and every payment is verified before it counts.",
  },
  {
    icon: Download,
    title: "Download instantly",
    description:
      "Get private, time-limited download links for the files you own.",
  },
]

const categories = [
  { icon: LayoutTemplate, label: "Website Templates" },
  { icon: Blocks, label: "UI Kits" },
  { icon: FileCode2, label: "Source Code" },
  { icon: Palette, label: "Graphics" },
  { icon: PenTool, label: "Illustrations" },
  { icon: Library, label: "E-books" },
  { icon: MonitorPlay, label: "Presentations" },
  { icon: Gem, label: "Other Assets" },
]

const values = [
  {
    icon: CheckCircle2,
    title: "Admin-approved listings",
    description: "Quality is reviewed before anything goes live.",
  },
  {
    icon: Star,
    title: "Verified-buyer reviews",
    description: "Honest ratings from people who actually purchased.",
  },
  {
    icon: ShieldCheck,
    title: "Server-verified payments",
    description: "We never trust a client redirect alone.",
  },
  {
    icon: Download,
    title: "Private file delivery",
    description: "Purchases are delivered through authorized links.",
  },
]


/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function AboutContent() {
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

        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl"
          >
            A trusted home for digital creators and buyers
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground"
          >
            PixelMart connects independent creators with people looking for
            ready-to-use creative and technical assets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              size="lg"
              className="h-11 px-6"
            >
              Explore products
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 px-6"
            >
              Become a seller
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <span className="text-sm font-semibold tracking-widest text-primary uppercase">
              Our mission
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Creators keep creating. Buyers keep discovering.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Independent digital creators need a trusted place to list, price
              and monetize their work without building their own storefront or
              payment pipeline. Buyers need a fast, searchable and trustworthy
              way to find verified resources, pay safely and access their
              downloads reliably.
            </p>
            <p className="mt-3 text-muted-foreground">
              PixelMart brings both sides together in one marketplace built on
              fair splits, moderation and secure delivery.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative grid grid-cols-2 gap-4">
              {[
                { icon: Store, label: "Curated catalog", value: "Approved only" },
                { icon: Wallet, label: "Seller share", value: "90%" },
                { icon: ShieldCheck, label: "Platform fee", value: "10%" },
                { icon: Download, label: "Delivery", value: "Secure links" },
              ].map(({ icon: Icon, label, value }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border bg-card p-5 shadow-sm"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-4 text-xl font-semibold">{value}</p>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              What we offer
            </h2>
            <p className="mt-3 text-muted-foreground">
              A complete marketplace experience for every side of the exchange.
            </p>
          </Reveal>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {offerings.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={item}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border bg-card p-6 shadow-sm transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-muted-foreground">
            Three simple steps from discovery to download.
          </p>
        </Reveal>

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {steps.map(({ icon: Icon, title, description }, index) => (
            <motion.li key={title} variants={item} className="relative">
              <div className="flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-3xl font-bold text-muted-foreground/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </section>

      {/* Categories */}
      <section className="border-y bg-muted/30 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              What you can find
            </h2>
            <p className="mt-3 text-muted-foreground">
              Assets for designers, developers and storytellers.
            </p>
          </Reveal>

          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {categories.map(({ icon: Icon, label }) => (
              <motion.li
                key={label}
                variants={item}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-sm"
              >
                <Icon className="size-4 text-primary" />
                {label}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Built on trust
          </h2>
          <p className="mt-3 text-muted-foreground">
            Principles that shape every listing, payment and download.
          </p>
        </Reveal>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={item}
              className="flex flex-col items-start rounded-2xl border bg-card p-6 shadow-sm"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-chart-3/10 text-chart-3">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>
      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/15 via-card to-accent/40 px-6 py-14 text-center sm:px-12">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -top-20 left-1/2 size-64 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <h2 className="relative text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Ready to start?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-muted-foreground">
              Create an account to buy your next asset, or start selling your
              own work today.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Button
                size="lg"
                className="h-11 px-6"
              >
                Create account
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-6"
              >
                Explore products
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
