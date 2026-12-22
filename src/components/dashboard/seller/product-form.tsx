"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

import { PRODUCT_CATEGORIES } from "./const_data/product-categories";
import {
  formatFileSize,
  MAX_DIGITAL_FILE_BYTES,
  MAX_PREVIEW_IMAGES,
  MAX_PREVIEW_IMAGE_BYTES,
  MAX_TAGS,
  MAX_THUMBNAIL_BYTES,
} from "./const_data/product-limits";
import { FileField } from "./file-field";
import { ImagePreviewField } from "./image-preview-field";
import { productSchema, type ProductFormValues } from "./product-schema";
import { TagSelector } from "./tag-selector";

export type ProductFormMode = "create" | "update";

const CATEGORY_OPTIONS = PRODUCT_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

const MAX_SHORT_DESCRIPTION = 200;
const MAX_FULL_DESCRIPTION = 5000;

type RejectField = "thumbnail" | "previewImages" | "digitalFile";

function getDefaultValues(): ProductFormValues {
  return {
    title: "",
    category: "",
    shortDescription: "",
    fullDescription: "",
    thumbnail: null,
    previewImages: [],
    regularPrice: "",
    discountPrice: "",
    tags: [],
    digitalFile: null,
  };
}

type ProductFormProps = {
  mode?: ProductFormMode;
};

export function ProductForm({ mode = "create" }: ProductFormProps) {
  const isUpdate = mode === "update";
  const [rejectErrors, setRejectErrors] = useState<
    Partial<Record<RejectField, string>>
  >({});

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: getDefaultValues(),
  });

  const thumbnail = watch("thumbnail");
  const previewImages = watch("previewImages");
  const fullDescription = watch("fullDescription");
  const tags = watch("tags");
  const digitalFile = watch("digitalFile");

  function clearRejectError(field: RejectField) {
    setRejectErrors((previous) => {
      if (!(field in previous)) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function rejectField(field: RejectField, message: string) {
    setRejectErrors((previous) => ({ ...previous, [field]: message }));
  }

  function handleThumbnailAdd(file: File) {
    clearRejectError("thumbnail");
    setValue("thumbnail", file, { shouldDirty: true });
  }

  function handleThumbnailRemove() {
    clearRejectError("thumbnail");
    setValue("thumbnail", null, { shouldDirty: true });
  }

  function handlePreviewAdd(file: File) {
    clearRejectError("previewImages");
    setValue("previewImages", [...getValues("previewImages"), file], {
      shouldDirty: true,
    });
  }

  function handlePreviewRemove(index: number) {
    clearRejectError("previewImages");
    setValue(
      "previewImages",
      getValues("previewImages").filter((_, itemIndex) => itemIndex !== index),
      { shouldDirty: true },
    );
  }

  function handleTagsChange(next: string[]) {
    setValue("tags", next, { shouldDirty: true });
  }

  function handleDigitalFileAdd(file: File) {
    clearRejectError("digitalFile");
    setValue("digitalFile", file, { shouldDirty: true });
  }

  function handleDigitalFileRemove() {
    clearRejectError("digitalFile");
    setValue("digitalFile", null, { shouldDirty: true });
  }

  function handleReset() {
    reset(getDefaultValues());
    setRejectErrors({});
  }

  function handleValidSubmit(values: ProductFormValues) {
    // No API call yet. Save and upload come in a later step.
    console.log(isUpdate ? "Update product (not saved)" : "Create product (not saved)", {
      ...values,
      regularPrice: Number(values.regularPrice),
      discountPrice:
        values.discountPrice === "" ? null : Number(values.discountPrice),
    });

    toast.add({
      type: "success",
      description: "The form is valid. Saving is not connected yet.",
    });
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(handleValidSubmit)}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">
          {isUpdate ? "Update Product" : "Add Product"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isUpdate
            ? "Change your product details."
            : "Add a new digital product. An Admin will review it before it goes live."}
        </p>
      </div>

      {/* Section 1: Product Info */}
      <Card>
        <CardHeader>
          <CardTitle>Product Info</CardTitle>
          <CardDescription>
            Name, category, and description of your product.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={!!errors.title}>
              <FieldLabel htmlFor="title">Title *</FieldLabel>
              <Input
                id="title"
                placeholder="e.g. Minimal Portfolio Template"
                className="h-10"
                aria-invalid={!!errors.title}
                {...register("title")}
              />
              <FieldError errors={[errors.title]} />
            </Field>

            <Field data-invalid={!!errors.category}>
              <FieldLabel htmlFor="category">Category *</FieldLabel>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <Select
                    items={CATEGORY_OPTIONS}
                    value={field.value || null}
                    onValueChange={(value) => field.onChange(value ?? "")}
                  >
                    <SelectTrigger
                      id="category"
                      className="h-10 w-full"
                      aria-invalid={!!errors.category}
                    >
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORY_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError errors={[errors.category]} />
            </Field>

            <Field data-invalid={!!errors.shortDescription}>
              <div className="flex items-center justify-between gap-3">
                <FieldLabel htmlFor="shortDescription">
                  Short Description *
                </FieldLabel>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {watch("shortDescription").length} / {MAX_SHORT_DESCRIPTION}
                </span>
              </div>
              <Textarea
                id="shortDescription"
                placeholder="One or two lines for product cards and search results."
                rows={3}
                aria-invalid={!!errors.shortDescription}
                {...register("shortDescription")}
              />
              <FieldError errors={[errors.shortDescription]} />
            </Field>

            <Field data-invalid={!!errors.fullDescription}>
              <div className="flex items-center justify-between gap-3">
                <FieldLabel htmlFor="fullDescription">
                  Full Description *
                </FieldLabel>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {fullDescription.length} / {MAX_FULL_DESCRIPTION}
                </span>
              </div>
              <Textarea
                id="fullDescription"
                placeholder="Describe what the buyer gets: files, folders, features, and how to use the product."
                rows={8}
                aria-invalid={!!errors.fullDescription}
                {...register("fullDescription")}
              />
              <FieldError errors={[errors.fullDescription]} />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      {/* Section 2: Images */}
      <Card>
        <CardHeader>
          <CardTitle>Images</CardTitle>
          <CardDescription>
            Images show on product cards, the cart, and the product gallery.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={!!errors.thumbnail}>
              <FieldLabel htmlFor="thumbnail">Thumbnail *</FieldLabel>
              <FieldDescription>
                1 image, {formatFileSize(MAX_THUMBNAIL_BYTES)} or less. This
                image shows on product cards and in the cart.
              </FieldDescription>
              <ImagePreviewField
                id="thumbnail"
                files={thumbnail ? [thumbnail] : []}
                maxFiles={1}
                maxBytes={MAX_THUMBNAIL_BYTES}
                rejectionError={rejectErrors.thumbnail}
                onAdd={handleThumbnailAdd}
                onRemove={handleThumbnailRemove}
                onReject={(message) => rejectField("thumbnail", message)}
              />
              <FieldError errors={[errors.thumbnail]} />
            </Field>

            <Field data-invalid={!!errors.previewImages}>
              <div className="flex items-center justify-between gap-3">
                <FieldLabel htmlFor="previewImages">
                  Preview Images *
                </FieldLabel>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {previewImages.length} / {MAX_PREVIEW_IMAGES}
                </span>
              </div>
              <FieldDescription>
                1 to {MAX_PREVIEW_IMAGES} images,{" "}
                {formatFileSize(MAX_PREVIEW_IMAGE_BYTES)} each or less. These
                images show in the product gallery.
              </FieldDescription>
              <ImagePreviewField
                id="previewImages"
                files={previewImages}
                maxFiles={MAX_PREVIEW_IMAGES}
                maxBytes={MAX_PREVIEW_IMAGE_BYTES}
                rejectionError={rejectErrors.previewImages}
                onAdd={handlePreviewAdd}
                onRemove={handlePreviewRemove}
                onReject={(message) => rejectField("previewImages", message)}
              />
              <FieldError
                errors={[
                  errors.previewImages as { message?: string } | undefined,
                ]}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      {/* Section 3: Pricing and Tags */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing and Tags</CardTitle>
          <CardDescription>
            Set the price in BDT and choose tags that describe your product.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={!!errors.regularPrice}>
                <FieldLabel htmlFor="regularPrice">Regular Price *</FieldLabel>
                <Input
                  id="regularPrice"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  className="h-10"
                  aria-invalid={!!errors.regularPrice}
                  {...register("regularPrice")}
                />
                <FieldError errors={[errors.regularPrice]} />
              </Field>

              <Field data-invalid={!!errors.discountPrice}>
                <FieldLabel htmlFor="discountPrice">Discount Price</FieldLabel>
                <Input
                  id="discountPrice"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  className="h-10"
                  aria-invalid={!!errors.discountPrice}
                  {...register("discountPrice")}
                />
                <FieldDescription>
                  Leave empty if there is no discount.
                </FieldDescription>
                <FieldError errors={[errors.discountPrice]} />
              </Field>
            </div>

            <Field data-invalid={!!errors.tags}>
              <div className="flex items-center justify-between gap-3">
                <FieldLabel>Tags *</FieldLabel>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {tags.length} / {MAX_TAGS}
                </span>
              </div>
              <FieldDescription>
                Choose 1 to {MAX_TAGS} tags from the list.
              </FieldDescription>
              <TagSelector selected={tags} onChange={handleTagsChange} />
              <FieldError errors={[errors.tags]} />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      {/* Section 4: Digital File */}
      <Card>
        <CardHeader>
          <CardTitle>Digital File</CardTitle>
          <CardDescription>
            This is the private file the buyer downloads after purchase.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={!!errors.digitalFile}>
              <FieldLabel htmlFor="digitalFile">Digital File *</FieldLabel>
              <FieldDescription>
                Any type except image, video, and audio. Max{" "}
                {formatFileSize(MAX_DIGITAL_FILE_BYTES)}. The file is private.
                Upload comes later.
              </FieldDescription>
              <FileField
                id="digitalFile"
                file={digitalFile}
                rejectionError={rejectErrors.digitalFile}
                onAdd={handleDigitalFileAdd}
                onRemove={handleDigitalFileRemove}
                onReject={(message) => rejectField("digitalFile", message)}
              />
              <FieldError
                errors={[
                  errors.digitalFile as { message?: string } | undefined,
                ]}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">
          Saving is not ready yet. The save button is off for now.
        </p>

        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            className="h-10 sm:w-fit"
            onClick={handleReset}
          >
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Reset form
          </Button>

          <Button type="submit" className="h-10 flex-1" disabled>
            {isUpdate ? "Update product" : "Save product"}
          </Button>
        </div>
      </div>
    </form>
  );
}
