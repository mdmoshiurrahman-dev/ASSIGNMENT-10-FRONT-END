"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Eye, EyeOff, Trash2, Upload, User } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { Spinner } from "@/components/ui/spinner";
import GoogleLogin from "@/components/(auth)/GoogleLogin";
import Image from "next/image";

const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_PHOTO_TYPES = ["image/png", "image/jpeg", "image/webp"];

const signUpSchema = z
  .object({
    firstName: z.string().min(1, "First name is required").max(50),
    lastName: z.string().min(1, "Last name is required").max(50),
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100)
      .regex(/[A-Z]/, "Password must include at least 1 uppercase letter")
      .regex(/[a-z]/, "Password must include at least 1 lowercase letter"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof signUpSchema>;

function PasswordInput({
  id,
  placeholder,
  autoComplete,
  ...field
}: {
  id: string;
  placeholder: string;
  autoComplete: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="h-10 pr-10"
        {...field}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
      >
        {!visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("Please choose a PNG, JPG or WEBP image.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }
    setPhotoError(null);
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto({ file, url: URL.createObjectURL(file) });
  }

  function removePhoto() {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(null);
    setPhotoError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const onSubmit = async (values: SignUpValues) => {
    setIsPending(true);
    const imageUrl = await uploadImageToImgBB(
      photo?.file ? photo?.file : undefined,
    );
    const { error } = await signUp.email({
      name: `${values.firstName} ${values.lastName}`.trim(),
      email: values.email,
      password: values.password,
      callbackURL: "/dashboard/buyer",
      ...(imageUrl && {
        image: imageUrl as string,
      }),
    });

    if (error) {
      setError("root", {
        message: error.message ?? "Registration failed. Please try again.",
      });
      setIsPending(false);
      return;
    }

    router.push("/dashboard/buyer");
    router.refresh();
  };

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl">Create your account</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="gap-5">
            {/* Profile photo with live preview */}
            <Field>
              <FieldLabel htmlFor="image">Profile photo</FieldLabel>
              <div className="flex items-center gap-4 rounded-xl border bg-muted/40 p-4">
                <div className="relative shrink-0">
                  <div className="flex size-13 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-muted text-muted-foreground ring-1 ring-border">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <Image
                       height={800}
                       width={800}
                        src={photo.url}
                        alt="Profile preview"
                        className="size-full object-cover"
                      />
                    ) : (
                      <User className="size-8" />
                    )}
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs text-muted-foreground">
                      {photo ? photo.file.name : "No photo selected yet"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      className="gap-1.5"
                    >
                      <Upload />
                      {photo ? "Change" : "Upload"}
                    </Button>
                    {photo && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={removePhoto}
                        className="gap-1.5 text-destructive hover:text-destructive"
                      >
                        <Trash2 />
                        Remove
                      </Button>
                    )}
                  </div>
                </div>

                <Input
                  ref={fileInputRef}
                  id="image"
                  name="image"
                  type="file"
                  accept={ALLOWED_PHOTO_TYPES.join(",")}
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>
              {photoError ||
                (!photo && (
                  <p className="text-sm text-destructive">{photoError}</p>
                ))}
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="firstName">First name</FieldLabel>
                <Input
                  id="firstName"
                  placeholder=""
                  autoComplete="given-name"
                  className="h-10"
                  {...register("firstName")}
                />
                {errors.firstName && (
                  <p className="text-sm text-destructive">
                    {errors.firstName.message}
                  </p>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                <Input
                  id="lastName"
                  placeholder=""
                  autoComplete="family-name"
                  className="h-10"
                  {...register("lastName")}
                />
                {errors.lastName && (
                  <p className="text-sm text-destructive">
                    {errors.lastName.message}
                  </p>
                )}
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder=""
                autoComplete="email"
                className="h-10"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <PasswordInput
                id="password"
                placeholder=""
                autoComplete="new-password"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="confirmPassword">
                Confirm password
              </FieldLabel>
              <PasswordInput
                id="confirmPassword"
                placeholder=""
                autoComplete="new-password"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">
                  {errors.confirmPassword.message}
                </p>
              )}
            </Field>

            <Field orientation="horizontal" className="items-start">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-0.5 border border-black dark:border-white"
              />

              <div className="space-y-1">
                <FieldLabel
                  htmlFor="terms"
                  className="leading-snug font-normal"
                >
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </FieldLabel>
              </div>
            </Field>

            {errors.root?.message && (
              <p className="text-sm text-destructive" role="alert">
                {errors.root.message}
              </p>
            )}

            <Button type="submit" className="h-10 w-full" disabled={isPending}>
              {isPending ? <Spinner /> : "Create account"}
            </Button>

            <FieldSeparator>or continue with</FieldSeparator>

            <GoogleLogin />
          </FieldGroup>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
