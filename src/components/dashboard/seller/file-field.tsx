"use client";

import { FileUp, X } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";

import { formatFileSize, MAX_DIGITAL_FILE_BYTES } from "./const_data/product-limits";
import { getDigitalFileError } from "./product-schema";

type FileFieldProps = {
  id: string;
  file: File | null;
  disabled?: boolean;
  rejectionError?: string;
  onAdd: (file: File) => void;
  onRemove: () => void;
  onReject: (message: string) => void;
};

export function FileField({
  id,
  file,
  disabled = false,
  rejectionError,
  onAdd,
  onRemove,
  onReject,
}: FileFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Clear the native input when the file is removed, so the same file can be picked again.
  useEffect(() => {
    if (!file && inputRef.current) {
      inputRef.current.value = "";
    }
  }, [file]);

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";

    if (!picked) {
      return;
    }

    const error = getDigitalFileError(picked);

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
        className="sr-only"
        disabled={disabled}
        onChange={handleInputChange}
      />

      {file ? (
        <div className="flex items-center gap-3 rounded-xl border p-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <FileUp aria-hidden="true" className="size-5 text-muted-foreground" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(file.size)} · {file.type || "Unknown type"}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            Change
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={disabled}
            onClick={onRemove}
            aria-label={`Remove ${file.name}`}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="flex h-24 w-full flex-col gap-1.5 rounded-xl border-dashed font-normal"
        >
          <FileUp aria-hidden="true" className="size-5 text-muted-foreground" />
          <span>Choose digital file</span>
          <span className="text-xs font-normal text-muted-foreground">
            Up to {formatFileSize(MAX_DIGITAL_FILE_BYTES)}
          </span>
        </Button>
      )}

      <FieldError
        errors={rejectionError ? [{ message: rejectionError }] : undefined}
      />
    </div>
  );
}
