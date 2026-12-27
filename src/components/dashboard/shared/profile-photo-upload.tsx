"use client";

import { Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";

type ProfilePhotoUploadProps = {
  id: string;
  value: string;
  initials: string;
  onChange: (value: string) => void;
  onFileSelect?: (file: File | null) => void;
  disabled?: boolean;
};

export function ProfilePhotoUpload({
  id,
  value,
  initials,
  onChange,
  onFileSelect,
  disabled = false,
}: ProfilePhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    setError(null);
    onFileSelect?.(file);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleRemovePhoto() {
    setError(null);
    onFileSelect?.(null);
    onChange("");
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-4 rounded-xl border border-dashed border-border bg-muted/30 p-4 sm:flex-row sm:items-center">
        <Avatar className="size-20 shrink-0">
          {value ? (
            <AvatarImage src={value} alt="Profile photo preview" />
          ) : null}
          <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              id={id}
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={disabled}
              onChange={handleFileChange}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="h-9"
            >
              <Upload data-icon="inline-start" aria-hidden="true" />
              {value ? "Change Photo" : "Upload Photo"}
            </Button>

            {value ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={disabled}
                onClick={handleRemovePhoto}
                className="h-9 text-muted-foreground"
              >
                <Trash2 data-icon="inline-start" aria-hidden="true" />
                Remove
              </Button>
            ) : null}
          </div>

          <p className="text-xs text-muted-foreground">
            Upload a square image for best results. Saved when you click Save
            Changes.
          </p>
        </div>
      </div>

      <FieldError errors={error ? [{ message: error }] : undefined} />
    </div>
  );
}
