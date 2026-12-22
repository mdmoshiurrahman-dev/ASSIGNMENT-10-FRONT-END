import { z } from "zod";

import { PRODUCT_CATEGORIES } from "./const_data/product-categories";
import {
  formatFileSize,
  MAX_DIGITAL_FILE_BYTES,
  MAX_PREVIEW_IMAGES,
  MAX_PREVIEW_IMAGE_BYTES,
  MAX_TAGS,
  MAX_THUMBNAIL_BYTES,
  MIN_TAGS,
} from "./const_data/product-limits";
import { PRODUCT_TAGS } from "./const_data/product-tags";

const BLOCKED_MIME_PREFIXES = ["image/", "video/", "audio/"];

const BLOCKED_EXTENSIONS = [
  // image
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".bmp",
  ".svg",
  ".avif",
  ".ico",
  ".tif",
  ".tiff",
  ".heic",
  ".heif",
  // video
  ".mp4",
  ".mov",
  ".avi",
  ".mkv",
  ".webm",
  ".m4v",
  ".wmv",
  ".flv",
  ".mpg",
  ".mpeg",
  ".3gp",
  // audio
  ".mp3",
  ".wav",
  ".ogg",
  ".flac",
  ".aac",
  ".m4a",
  ".wma",
  ".opus",
];

const IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".bmp",
  ".svg",
  ".avif",
];

function isFileValue(value: unknown): value is File {
  return typeof File !== "undefined" && value instanceof File;
}

function getExtension(name: string): string {
  const index = name.lastIndexOf(".");
  return index === -1 ? "" : name.slice(index).toLowerCase();
}

export function isImageFile(file: File): boolean {
  if (file.type) {
    return file.type.toLowerCase().startsWith("image/");
  }

  return IMAGE_EXTENSIONS.includes(getExtension(file.name));
}

export function isBlockedDigitalFile(file: File): boolean {
  const type = file.type.toLowerCase();

  if (type && BLOCKED_MIME_PREFIXES.some((prefix) => type.startsWith(prefix))) {
    return true;
  }

  // Fallback for browsers that do not give a MIME type.
  return BLOCKED_EXTENSIONS.includes(getExtension(file.name));
}

export function getImageFileError(
  file: File,
  maxBytes: number,
): string | null {
  if (!isImageFile(file)) {
    return "Choose an image file (JPG, PNG, WebP, GIF, or SVG).";
  }

  if (file.size <= 0) {
    return "This image file is empty.";
  }

  if (file.size > maxBytes) {
    return `Image must be ${formatFileSize(maxBytes)} or less.`;
  }

  return null;
}

export function getDigitalFileError(file: File): string | null {
  if (isBlockedDigitalFile(file)) {
    return "Image, video, and audio files are not allowed. Use a document, archive, or another type.";
  }

  if (file.size <= 0) {
    return "This file is empty.";
  }

  if (file.size > MAX_DIGITAL_FILE_BYTES) {
    return `File must be ${formatFileSize(MAX_DIGITAL_FILE_BYTES)} or less.`;
  }

  return null;
}

function isPositivePrice(value: string): boolean {
  return /^\d+(\.\d+)?$/.test(value) && Number(value) > 0;
}

function isNonNegativePrice(value: string): boolean {
  return /^\d+(\.\d+)?$/.test(value) && Number(value) >= 0;
}

const thumbnailSchema = z
  .custom<File | null>(
    (value) => value === null || isFileValue(value),
    "Choose a thumbnail image.",
  )
  .superRefine((file, ctx) => {
    if (!file) {
      ctx.addIssue({ code: "custom", message: "Choose a thumbnail image." });
      return;
    }

    const error = getImageFileError(file, MAX_THUMBNAIL_BYTES);

    if (error) {
      ctx.addIssue({ code: "custom", message: error });
    }
  });

const previewImagesSchema = z
  .array(z.custom<File>((value) => isFileValue(value), "Choose image files."))
  .min(1, "Add at least 1 preview image.")
  .max(MAX_PREVIEW_IMAGES, `Add up to ${MAX_PREVIEW_IMAGES} preview images.`)
  .superRefine((files, ctx) => {
    files.forEach((file, index) => {
      const error = getImageFileError(file, MAX_PREVIEW_IMAGE_BYTES);

      if (error) {
        ctx.addIssue({ code: "custom", path: [index], message: error });
      }
    });
  });

const digitalFileSchema = z
  .custom<File | null>(
    (value) => value === null || isFileValue(value),
    "Choose a digital file.",
  )
  .superRefine((file, ctx) => {
    if (!file) {
      ctx.addIssue({ code: "custom", message: "Choose a digital file." });
      return;
    }

    const error = getDigitalFileError(file);

    if (error) {
      ctx.addIssue({ code: "custom", message: error });
    }
  });

export const productSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters.")
      .max(120, "Title must be 120 characters or less."),
    category: z
      .string()
      .min(1, "Choose a category.")
      .refine(
        (value) => (PRODUCT_CATEGORIES as readonly string[]).includes(value),
        "Choose a category from the list.",
      ),
    shortDescription: z
      .string()
      .trim()
      .min(10, "Short description must be at least 10 characters.")
      .max(200, "Short description must be 200 characters or less."),
    fullDescription: z
      .string()
      .trim()
      .min(20, "Full description must be at least 20 characters.")
      .max(5000, "Full description must be 5000 characters or less."),
    thumbnail: thumbnailSchema,
    previewImages: previewImagesSchema,
    regularPrice: z
      .string()
      .trim()
      .min(1, "Regular price is required.")
      .refine(isPositivePrice, "Enter a regular price greater than 0.")
      .refine(
        (value) => Number(value) <= 1_000_000,
        "Regular price must be 1,000,000 or less.",
      ),
    discountPrice: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || isNonNegativePrice(value),
        "Enter a discount price of 0 or more.",
      ),
    tags: z
      .array(z.string())
      .min(MIN_TAGS, "Choose at least 1 tag.")
      .max(MAX_TAGS, `Choose up to ${MAX_TAGS} tags.`)
      .refine(
        (tags) => tags.every((tag) => PRODUCT_TAGS.includes(tag)),
        "Choose tags from the list.",
      ),
    digitalFile: digitalFileSchema,
  })
  .superRefine((values, ctx) => {
    if (values.discountPrice === "") {
      return;
    }

    if (Number(values.discountPrice) >= Number(values.regularPrice)) {
      ctx.addIssue({
        code: "custom",
        path: ["discountPrice"],
        message: "Discount price must be less than the regular price.",
      });
    }
  });

export type ProductFormValues = z.infer<typeof productSchema>;
