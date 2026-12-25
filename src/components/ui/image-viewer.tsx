"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";

import { X, ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

interface ImageViewerProps {
  images: string[];
  fileType: string;
  previewTitle: string;
}

export default function ImageViewer({ images, fileType, previewTitle }: ImageViewerProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openFull = useCallback(() => {
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (event.key === "ArrowRight") {
        setActiveIndex((i) => Math.min(images.length - 1, i + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, images.length, close]);

  if (!open || images.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="relative max-h-[90vh] max-w-[90vw] flex items-center justify-center">
        <Button
          className="absolute top-3 right-3"
          variant="ghost"
          size="icon"
          render={<button className="size-8 rounded-full bg-white/10 p-0 hover:bg-white/20" onClick={close} />}
          aria-label="Close full screen"
        >
          <X className="size-5" />
        </Button>

        <Image
          src={images[activeIndex]}
          alt={`${previewTitle} image ${activeIndex + 1}`}
          width={900}
          height={700}
          className={cn(
            "max-h-[85vh] max-w-[85vw] rounded-xl object-contain outline-none select-none",
            activeIndex === 0 && "shadow-2xl"
          )}
          onClick={openFull}
        />

        {images.length > 1 && (
          <>
            <Button
              className="absolute left-3 top-1/2 -translate-y-1/2"
              variant="ghost"
              size="icon"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous image"
            >
              <ChevronLeft className="size-5" />
            </Button>
            <Button
              className="absolute right-3 top-1/2 -translate-y-1/2"
              variant="ghost"
              size="icon"
              disabled={activeIndex === images.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(images.length - 1, i + 1))}
              aria-label="Next image"
            >
              <ChevronRight className="size-5" />
            </Button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "h-2 w-2 rounded-full transition",
                    i === activeIndex ? "bg-white" : "bg-white/40 hover:bg-white/70"
                  )}
                  aria-label={`Image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
