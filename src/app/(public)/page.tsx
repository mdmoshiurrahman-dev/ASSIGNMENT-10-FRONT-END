import { Search, ShieldCheck, LayoutGrid } from "lucide-react";

import { HeroSearch } from "@/components/(public)/home/hero-search";
import { HowItWorks } from "@/components/(public)/home/how-it-works";
import { TrendingProducts } from "@/components/(public)/home/trending-products";
import { WhyChoosePixelMart } from "@/components/(public)/home/why-choose-pixelmart";
import LoadCustomerReviews from "@/components/(public)/home/customer-reviews-main";
import { Suspense } from "react";
import { CustomerReviewsSkeleton } from "@/components/(public)/home/customer-review-skeleton";

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 pt-20 pb-12 text-foreground sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -bottom-4 z-0 h-full w-full shrink-0 rounded-3xl bg-primary/5 opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-0 size-96 shrink-0 rounded-full bg-accent/20 opacity-80 blur-xl"
        />

        <div className="relative z-10 mx-4 w-full max-w-5xl text-center">
          <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight transition-colors hover:text-primary sm:text-5xl lg:text-6xl">
            <span className="relative">
              Pixel
              <span className="absolute inset-0 -bottom-1 -left-1 rounded-full bg-primary/10 opacity-30" />
              Mart
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground transition-colors hover:text-foreground sm:text-xl">
            Discover, buy, and sell beautifully crafted digital assets. Join
            thousands of creators and buyers on the marketplace built for
            digital creativity.
          </p>

          <HeroSearch />

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6 transition-all hover:bg-muted hover:shadow-lg">
              <Search
                className="mx-auto mb-3 size-6 text-primary"
                aria-hidden="true"
              />
              <h3 className="mb-2 font-medium">Curated Selection</h3>
              <p className="text-sm text-muted-foreground">
                Only approved, high-quality digital assets
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 transition-all hover:bg-muted hover:shadow-lg">
              <LayoutGrid
                className="mx-auto mb-3 size-6 text-primary"
                aria-hidden="true"
              />
              <h3 className="mb-2 font-medium">Verified Quality</h3>
              <p className="text-sm text-muted-foreground">
                Every product reviewed and approved
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 transition-all hover:bg-muted hover:shadow-lg">
              <ShieldCheck
                className="mx-auto mb-3 size-6 text-primary"
                aria-hidden="true"
              />
              <h3 className="mb-2 font-medium">Secure Downloads</h3>
              <p className="text-sm text-muted-foreground">
                Protected, private file delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      <TrendingProducts />
      <WhyChoosePixelMart />
      <HowItWorks />
      <Suspense fallback={<CustomerReviewsSkeleton />}>
        <LoadCustomerReviews />
      </Suspense>
    </>
  );
}
