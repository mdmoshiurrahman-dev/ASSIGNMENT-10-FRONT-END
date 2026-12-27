import { BadgeCheck, Lock, ShieldCheck, Wallet } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Admin-Approved Quality",
    description:
      "Every template, UI kit, and code package is reviewed and approved by our team before it goes live.",
  },
  {
    icon: Lock,
    title: "Secure Private Delivery",
    description:
      "Purchased files stay protected in private storage and are delivered via time-limited download links.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Creators & Reviews",
    description:
      "Buy with confidence from vetted sellers backed by ratings and reviews from real paying buyers.",
  },
  {
    icon: Wallet,
    title: "90% Creator Earnings",
    description:
      "Independent creators keep 90% of every sale with transparent reporting and verified checkout.",
  },
];

export function WhyChoosePixelMart() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-t border-border/60 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Built for Trust
          </p>
          <h2
            id="why-choose-heading"
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Why Choose PixelMart
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            A curated digital marketplace designed for reliable downloads,
            verified quality, and fair creator payouts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
