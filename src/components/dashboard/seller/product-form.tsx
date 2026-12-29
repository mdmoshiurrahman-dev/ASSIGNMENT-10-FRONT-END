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
import {
  getDigitalFileError,
  getImageFileError,
  productSchema,
  type ProductFormValues,
} from "./product-schema";
import { TagSelector } from "./tag-selector";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { ENVIRONMENTVARIABLES } from "@/app/env";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

export type ProductFormMode = "create" | "update";

const CATEGORY_OPTIONS = PRODUCT_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

const MAX_SHORT_DESCRIPTION = 200;
const MAX_FULL_DESCRIPTION = 5000;

type FileFieldName = "thumbnail" | "previewImages" | "digitalFile";
type FileErrors = Partial<Record<FileFieldName, string>>;

function getDefaultValues(
  initialValues?: Partial<ProductFormValues>,
): ProductFormValues {
  return {
    title: initialValues?.title ?? "",
    category: initialValues?.category ?? "",
    shortDescription: initialValues?.shortDescription ?? "",
    fullDescription: initialValues?.fullDescription ?? "",
    regularPrice: initialValues?.regularPrice ?? "",
    discountPrice: initialValues?.discountPrice ?? "",
    tags: initialValues?.tags ?? [],
  };
}

type ProductFormProps = {
  mode?: ProductFormMode;
  productId?: string;
  defaultValues?: Partial<ProductFormValues>;
};

export function ProductForm({
  mode = "create",
  productId,
  defaultValues,
}: ProductFormProps) {
  const isUpdate = mode === "update";

  // File fields live in state. They are checked without zod on submit.
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [previewImages, setPreviewImages] = useState<File[]>([]);
  const [digitalFile, setDigitalFile] = useState<File | null>(null);
  const [fileErrors, setFileErrors] = useState<FileErrors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: getDefaultValues(defaultValues),
  });

  const shortDescription = watch("shortDescription");
  const fullDescription = watch("fullDescription");
  const tags = watch("tags");

  function clearFileError(field: FileFieldName) {
    setFileErrors((previous) => {
      if (!(field in previous)) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
  }
  function setFileError(field: FileFieldName, message: string) {
    setFileErrors((previous) => ({ ...previous, [field]: message }));
  }

  function handleThumbnailAdd(file: File) {
    clearFileError("thumbnail");
    setThumbnail(file);
  }

  function handleThumbnailRemove() {
    clearFileError("thumbnail");
    setThumbnail(null);
  }

  function handlePreviewAdd(file: File) {
    clearFileError("previewImages");
    setPreviewImages((previous) => [...previous, file]);
  }

  function handlePreviewRemove(index: number) {
    clearFileError("previewImages");
    setPreviewImages((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function handleTagsChange(next: string[]) {
    setValue("tags", next, { shouldDirty: true, shouldValidate: true });
  }

  function handleDigitalFileAdd(file: File) {
    clearFileError("digitalFile");
    setDigitalFile(file);
  }

  function handleDigitalFileRemove() {
    clearFileError("digitalFile");
    setDigitalFile(null);
  }

  function handleReset() {
    reset(getDefaultValues(defaultValues));
    setThumbnail(null);
    setPreviewImages([]);
    setDigitalFile(null);
    setFileErrors({});
  }

  function validateFiles(): FileErrors {
    const nextErrors: FileErrors = {};

    if (!thumbnail) {
      nextErrors.thumbnail = "Choose a thumbnail image.";
    } else {
      const error = getImageFileError(thumbnail, MAX_THUMBNAIL_BYTES);
      if (error) {
        nextErrors.thumbnail = error;
      }
    }

    if (previewImages.length === 0) {
      nextErrors.previewImages = "Add at least 1 preview image.";
    } else {
      for (const file of previewImages) {
        const error = getImageFileError(file, MAX_PREVIEW_IMAGE_BYTES);
        if (error) {
          nextErrors.previewImages = error;
          break;
        }
      }
    }

    if (!digitalFile) {
      nextErrors.digitalFile = "Choose a digital file.";
    } else {
      const error = getDigitalFileError(digitalFile);
      if (error) {
        nextErrors.digitalFile = error;
      }
    }

    return nextErrors;
  }

  async function handleValidSubmit(values: ProductFormValues) {
    const nextErrors = validateFiles();
    if (Object.keys(nextErrors).length > 0) {
      setFileErrors(nextErrors);
      return;
    }
    setLoading(true);
    try {
      const previewImageUrls = await Promise.all(
        previewImages.map(async (file) => {
          return uploadImageToImgBB(file);
        }),
      );
      const thumbnailUrl = await uploadImageToImgBB(thumbnail as File);

      const digitalFileUrl = await uploadToCloudinary(digitalFile as File);
      const productData = {
        ...values,
        regularPrice: Number(values.regularPrice),
        discountPrice: values.discountPrice
          ? Number(values.discountPrice)
          : undefined,
        thumbnailUrl,
        previewImageUrls,
        digitalFileUrl,
      };
      const token = await getJwtTokenInClient();
      if (!token) {
        toast.add({
          type: "error",
          description: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products`,
        token,
        "POST",
        productData,
      );
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;
      if (!res.ok || !data?.success) {
        toast.add({
          type: "error",
          description: data?.message || "Failed to save the product.",
        });
        return;
      }

      toast.add({
        type: "success",
        title: "Your Product will review",
        description: "Please wait a little time, your product will review soon",
      });
      handleReset();
    } catch (error) {
      console.error("Failed to save product:", error);
      toast.add({
        type: "error",
        title: "Something is went wrong",
        description: "Please try again, if needed please contract us",
      });
    } finally {
      setLoading(false);
    }
  }
  async function handleUpdateSubmit(values: ProductFormValues) {
    if (!productId) {
      toast.add({
        type: "error",
        description: "Something is wrong",
      });
      return;
    }
    setLoading(true);
    try {
      const token = await getJwtTokenInClient();
      if (!token) {
        toast.add({
          type: "error",
          description: "Your session has expired. Please sign in again.",
        });
        return;
      }

      const updateData = {
        title: values.title,
        category: values.category,
        shortDescription: values.shortDescription,
        fullDescription: values.fullDescription,
        regularPrice: Number(values.regularPrice),
        discountPrice: values.discountPrice
          ? Number(values.discountPrice)
          : null,
        tags: values.tags,
      };

      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products/${encodeURIComponent(productId)}`,
        token,
        "PATCH",
        updateData,
      );
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;
      if (!res.ok || !data?.success) {
        toast.add({
          type: "error",
          description: data?.message || "Failed to update the product.",
        });
        return;
      }
      console.log(data);
      toast.add({
        type: "success",
        title: "Product updated",
        description:
          "Your product will be verify by us. It will take upto 12 hours",
      });
    } catch (error) {
      console.error("Failed to update product:", error);
      toast.add({
        type: "error",
        title: "Something went wrong",
        description: "Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(isUpdate ? handleUpdateSubmit : handleValidSubmit)}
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
                  {shortDescription.length} / {MAX_SHORT_DESCRIPTION}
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
      {!isUpdate && (
        <Card>
          <CardHeader>
            <CardTitle>Images</CardTitle>
            <CardDescription>
              Images show on product cards, the cart, and the product gallery.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={!!fileErrors.thumbnail}>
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
                  rejectionError={fileErrors.thumbnail}
                  onAdd={handleThumbnailAdd}
                  onRemove={handleThumbnailRemove}
                  onReject={(message) => setFileError("thumbnail", message)}
                />
              </Field>

              <Field data-invalid={!!fileErrors.previewImages}>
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
                  rejectionError={fileErrors.previewImages}
                  onAdd={handlePreviewAdd}
                  onRemove={handlePreviewRemove}
                  onReject={(message) => setFileError("previewImages", message)}
                />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
      )}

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
      {!isUpdate && (
        <Card>
          <CardHeader>
            <CardTitle>Digital File</CardTitle>
            <CardDescription>
              This is the private file the buyer downloads after purchase.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={!!fileErrors.digitalFile}>
                <FieldLabel htmlFor="digitalFile">Digital File *</FieldLabel>
                <FieldDescription>
                  Any type except image, video, and audio. Max{" "}
                  {formatFileSize(MAX_DIGITAL_FILE_BYTES)}. The file is private.
                  Upload comes later.
                </FieldDescription>
                <FileField
                  id="digitalFile"
                  file={digitalFile}
                  rejectionError={fileErrors.digitalFile}
                  onAdd={handleDigitalFileAdd}
                  onRemove={handleDigitalFileRemove}
                  onReject={(message) => setFileError("digitalFile", message)}
                />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
      )}
      <div className="flex flex-col gap-2">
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

          <Button
            type="submit"
            className="h-10 flex-1"
            disabled={loading || (isUpdate && !isDirty)}
          >
            {loading ? (
              <Spinner />
            ) : isUpdate ? (
              "Update product"
            ) : (
              "Save product"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
