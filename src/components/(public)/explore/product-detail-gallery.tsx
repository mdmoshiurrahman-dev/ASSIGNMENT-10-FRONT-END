"use client";

import {  useState } from "react";
import Image from "next/image";
import {  Maximize2,  } from "lucide-react";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type ProductDetailGalleryProps = {
  images: string[];
  title: string;
  category: string;
  discountPercent: number | null;
};

export function ProductDetailGallery({
  images,
  title,
  category,
  discountPercent,
}: ProductDetailGalleryProps) {
  const safeImages = images.filter(Boolean);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-label="Product preview gallery"
      className="flex flex-col gap-3"
    >
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="relative block size-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          aria-label={`Open full screen preview of ${title}`}
        >
          <Image
            src={safeImages[activeIndex]}
            alt={`${title} preview ${activeIndex + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </button>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
          <span className="max-w-[calc(100%-6.5rem)] truncate rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur-sm">
            {category}
          </span>
          {discountPercent !== null && discountPercent > 0 ? (
            <span className="shrink-0 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
              {discountPercent}% OFF
            </span>
          ) : null}
        </div>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          className="absolute right-4 bottom-4 rounded-full bg-background/90 shadow-sm backdrop-blur-sm hover:bg-background"
          onClick={() => setIsOpen(true)}
          aria-label="View full screen image"
        >
          <Maximize2 aria-hidden="true" />
        </Button>
      </div>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {safeImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1} of ${safeImages.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={cn(
                "relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                index === activeIndex
                  ? "border-primary ring-2 ring-primary/50"
                  : "border-border opacity-75 hover:opacity-100",
              )}
            >
              <Image
                src={image}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 25vw, 14vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
       <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        slides={safeImages.map((src) => ({ src }))}
        plugins={[Zoom]}
      />
    </section>
  );
}
