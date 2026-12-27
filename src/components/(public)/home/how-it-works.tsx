import { CreditCard, Download, Search } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Browse & Compare",
    description:
      "Search admin-approved templates, UI kits, and code packages by category, price, file type, and verified ratings.",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Secure Checkout",
    description:
      "Complete your purchase through SSLCommerz-verified payment with instant order confirmation.",
  },
  {
    step: "03",
    icon: Download,
    title: "Instant Private Download",
    description:
      "Access your purchased files anytime from your buyer library via time-limited signed download links.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-t border-border/60 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Simple Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Go from discovery to secure download in three straightforward steps.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  {step}
                </span>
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
