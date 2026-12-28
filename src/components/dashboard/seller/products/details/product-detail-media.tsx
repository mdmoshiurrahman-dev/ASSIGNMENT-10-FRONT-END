"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff, Maximize2 } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "yet-another-react-lightbox/styles.css";

type ProductDetailMediaProps = {
  thumbnail: string;
  previewImages: string[];
  title: string;
};

export function ProductDetailMedia({
  thumbnail,
  previewImages,
  title,
}: ProductDetailMediaProps) {
  const images = [thumbnail, ...previewImages].filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const safeIndex = images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Media</CardTitle>
        <CardDescription>
          Thumbnail and preview gallery visible to buyers.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {images.length === 0 ? (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-muted/40 text-muted-foreground">
            <ImageOff className="size-8" aria-hidden="true" />
            <p className="text-sm">No media was provided for this product.</p>
          </div>
        ) : (
          <>
            <div className="group relative overflow-hidden rounded-xl border bg-muted">
              <Badge
                variant="secondary"
                className="absolute top-3 left-3 z-10 shadow-sm"
              >
                {safeIndex === 0 ? "Thumbnail" : `Preview ${safeIndex}`}
              </Badge>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="block aspect-video w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                aria-label={`Open full screen preview of ${title}`}
              >
                <Image
                  src={images[safeIndex]}
                  alt={`${title} preview ${safeIndex + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>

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

            <div
              className={cn(
                "grid gap-2.5 sm:gap-3",
                images.length > 2 ? "grid-cols-4" : "grid-cols-2",
              )}
            >
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-current={index === safeIndex ? "true" : undefined}
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    index === safeIndex
                      ? "border-primary ring-2 ring-primary/50"
                      : "border-border opacity-75 hover:opacity-100",
                  )}
                >
                  <Image
                    src={image}
                    alt={`${title} thumbnail ${index + 1}`}
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            <Lightbox
              open={isOpen}
              close={() => setIsOpen(false)}
              index={safeIndex}
              slides={images.map((src) => ({ src }))}
              plugins={[Zoom]}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}
