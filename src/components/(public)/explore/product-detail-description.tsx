import { FileText } from "lucide-react";

type ProductDetailDescriptionProps = {
  fullDescription: string;
};

export function ProductDetailDescription({
  fullDescription,
}: ProductDetailDescriptionProps) {
  const paragraphs = fullDescription
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="product-description-heading"
      className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <FileText className="size-4" aria-hidden="true" />
        </span>
        <h2
          id="product-description-heading"
          className="text-lg font-semibold tracking-tight sm:text-xl"
        >
          Product Description
        </h2>
      </div>

      <div className="mt-4 space-y-3.5 text-sm leading-7 text-muted-foreground sm:text-[15px]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
