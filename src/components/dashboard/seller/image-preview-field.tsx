"use client";

import { ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";

import { formatFileSize } from "./const_data/product-limits";
import { getImageFileError } from "./product-schema";

type ImagePreviewFieldProps = {
  id: string;
  files: File[];
  maxFiles: number;
  maxBytes: number;
  disabled?: boolean;
  rejectionError?: string;
  onAdd: (file: File) => void;
  onRemove: (index: number) => void;
  onReject: (message: string) => void;
};

export function ImagePreviewField({
  id,
  files,
  maxFiles,
  maxBytes,
  disabled = false,
  rejectionError,
  onAdd,
  onRemove,
  onReject,
}: ImagePreviewFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const canAddMore = files.length < maxFiles;

  // Clear the native input when the list is empty, so the same file can be picked again.
  useEffect(() => {
    if (files.length === 0 && inputRef.current) {
      inputRef.current.value = "";
    }
  }, [files.length]);

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";

    if (!picked || !canAddMore) {
      return;
    }

    const error = getImageFileError(picked, maxBytes);

    if (error) {
      onReject(error);
      return;
    }

    onAdd(picked);
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        disabled={disabled || !canAddMore}
        onChange={handleInputChange}
      />

      <div className="flex flex-wrap gap-3">
        {files.map((file, index) => (
          <ImagePreviewItem
            key={`${file.name}-${file.lastModified}-${index}`}
            file={file}
            index={index}
            disabled={disabled}
            onRemove={onRemove}
          />
        ))}

        {canAddMore && (
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="flex size-28 flex-col gap-1.5 rounded-xl border-dashed text-xs font-normal text-muted-foreground sm:size-32"
          >
            <ImagePlus aria-hidden="true" className="size-5" />
            {files.length === 0 ? "Add image" : "Add more"}
          </Button>
        )}
      </div>

      {files.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {files.length} of {maxFiles}. Each image must be{" "}
          {formatFileSize(maxBytes)} or less. Preview only. Upload comes later.
        </p>
      )}

      <FieldError
        errors={rejectionError ? [{ message: rejectionError }] : undefined}
      />
    </div>
  );
}

type ImagePreviewItemProps = {
  file: File;
  index: number;
  disabled: boolean;
  onRemove: (index: number) => void;
};

function ImagePreviewItem({
  file,
  index,
  disabled,
  onRemove,
}: ImagePreviewItemProps) {
  // The item is keyed by the file, so a new file mounts a new URL.
  const [url] = useState(() => URL.createObjectURL(file));

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [url]);

  return (
    <div className="relative size-28 overflow-hidden rounded-xl border bg-muted sm:size-32">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={`Image ${index + 1}: ${file.name}`}
        className="size-full object-cover"
      />

      <Button
        type="button"
        variant="secondary"
        size="icon-sm"
        disabled={disabled}
        onClick={() => onRemove(index)}
        aria-label={`Remove ${file.name}`}
        className="absolute top-1 right-1 rounded-full shadow-sm"
      >
        <X aria-hidden="true" />
      </Button>
    </div>
  );
}
