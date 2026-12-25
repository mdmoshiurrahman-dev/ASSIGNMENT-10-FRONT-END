"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const goPrev = useCallback(() => {
    setActiveIndex((index) => (index - 1 + safeImages.length) % safeImages.length);
  }, [safeImages.length]);

  const goNext = useCallback(() => {
    setActiveIndex((index) => (index + 1) % safeImages.length);
  }, [safeImages.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      } else if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, goPrev, goNext]);

  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  if (!activeImage) {
    return null;
  }

  return (
    <section aria-label="Product preview gallery" className="flex flex-col gap-3">
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="relative block size-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          aria-label={`Open full screen preview of ${title}`}
        >
          <Image
            src={activeImage}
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

      {safeImages.length > 1 ? (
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
      ) : null}

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image preview`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative flex h-full max-h-[88vh] w-full max-w-6xl flex-col gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <span className="text-sm font-medium text-white/80">
                {activeIndex + 1} / {safeImages.length}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"
                onClick={() => setIsOpen(false)}
                aria-label="Close full screen preview"
                autoFocus
              >
                <X aria-hidden="true" />
              </Button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
              <Image
                src={activeImage}
                alt={`${title} full screen preview ${activeIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            {safeImages.length > 1 ? (
              <>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-background/90 shadow-md hover:bg-background sm:left-4"
                  onClick={goPrev}
                  aria-label="Previous image"
                >
                  <ChevronLeft aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-background/90 shadow-md hover:bg-background sm:right-4"
                  onClick={goNext}
                  aria-label="Next image"
                >
                  <ChevronRight aria-hidden="true" />
                </Button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
