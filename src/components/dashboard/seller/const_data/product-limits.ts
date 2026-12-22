// Hardcoded limits for the Seller Add/Update Product form.
// Cloudinary Free stops at 10 MB for a raw file, so the digital file limit is 8 MB.

export const MAX_THUMBNAIL_BYTES = 1 * 1024 * 1024; // 1 MB
export const MAX_PREVIEW_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB each
export const MAX_PREVIEW_IMAGES = 3;
export const MAX_DIGITAL_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
export const MAX_TAGS = 5;
export const MIN_TAGS = 1;

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${Number((bytes / 1024).toFixed(1))} KB`;
  }

  return `${Number((bytes / (1024 * 1024)).toFixed(2))} MB`;
}
