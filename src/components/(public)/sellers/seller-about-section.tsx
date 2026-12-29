import { ExternalLink, Globe, Mail, ShieldCheck, Sparkles } from "lucide-react";

import type { SellerProfileData } from "./types";

type SellerAboutSectionProps = {
  seller: SellerProfileData;
};

export function SellerAboutSection({ seller }: SellerAboutSectionProps) {
  return (
    <section
      aria-labelledby="about-store-heading"
      className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]"
    >
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" aria-hidden="true" />
          <h2 id="about-store-heading" className="text-lg font-semibold">
            About {seller.storeName}
          </h2>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {seller.storeDescription}
        </p>

        {seller.plannedProducts && (
          <div className="mt-5 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-foreground">
              What this store creates
            </h3>
            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
              {seller.plannedProducts}
            </p>
          </div>
        )}
      </div>

      <aside className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <h3 className="text-sm font-semibold text-foreground">
          Store Trust &amp; Contact
        </h3>

        <ul className="mt-4 space-y-3 text-sm">
          {seller.contactEmail && (
            <li className="flex items-start gap-2.5">
              <Mail
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <a
                href={`mailto:${seller.contactEmail}`}
                className="break-all text-muted-foreground transition-colors hover:text-primary"
              >
                {seller.contactEmail}
              </a>
            </li>
          )}
          {seller.socialLinks.map((link) => (
            <li key={link} className="flex items-start gap-2.5">
              <Globe
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-1 break-all text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="truncate">{link}</span>
                <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
