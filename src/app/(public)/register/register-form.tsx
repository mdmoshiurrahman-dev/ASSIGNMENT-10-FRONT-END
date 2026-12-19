"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { Eye, EyeOff, Trash2, Upload, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const MAX_PHOTO_SIZE = 5 * 1024 * 1024 // 5 MB
const ALLOWED_PHOTO_TYPES = ["image/png", "image/jpeg", "image/webp"]

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.86c2.26-2.08 3.58-5.15 3.58-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.08 7.91-2.91l-3.86-3c-1.07.72-2.44 1.15-4.05 1.15-3.11 0-5.75-2.1-6.69-4.93H1.33v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.31 14.31a7.2 7.2 0 0 1 0-4.61v-3.1H1.33a12 12 0 0 0 0 10.82l3.98-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.33 6.6l3.98 3.1C6.25 6.86 8.89 4.75 12 4.75Z"
      />
    </svg>
  )
}

function PasswordInput({
  id,
  name,
  placeholder,
  autoComplete,
}: {
  id: string
  name: string
  placeholder: string
  autoComplete: string
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <Input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        minLength={6}
        className="h-10 pr-10"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  )
}

export function RegisterForm() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null)
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")

  const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ")
  const initials = [firstName, lastName]
    .map((part) => part.trim()[0]?.toUpperCase())
    .filter(Boolean)
    .join("")

  function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("Please choose a PNG, JPG or WEBP image.")
      event.target.value = ""
      return
    }
    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("Image must be 5 MB or smaller.")
      event.target.value = ""
      return
    }

    setPhotoError(null)
    if (photo) URL.revokeObjectURL(photo.url)
    setPhoto({ file, url: URL.createObjectURL(file) })
  }

  function removePhoto() {
    if (photo) URL.revokeObjectURL(photo.url)
    setPhoto(null)
    setPhotoError(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const image = data.image instanceof File && data.image.name ? data.image.name : null
    console.log("Register form data:", {
      ...data,
      name: fullName,
      image,
    })
  }

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl">Create your account</CardTitle>
        <CardDescription>
          Join PixelMart to buy and sell digital products.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-5">
            {/* Profile photo with live preview */}
            <Field>
              <FieldLabel htmlFor="image">Profile photo</FieldLabel>
              <div className="flex items-center gap-4 rounded-xl border bg-muted/40 p-4">
                <div className="relative shrink-0">
                  <div className="flex size-13 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-muted text-muted-foreground ring-1 ring-border">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photo.url}
                        alt="Profile preview"
                        className="size-full object-cover"
                      />
                    ) : initials ? (
                      <span className="text-2xl font-semibold">{initials}</span>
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
              {photoError ? (
                <p className="text-sm text-destructive">{photoError}</p>
              ) : (
                <FieldDescription>
                  PNG, JPG or WEBP up to 5 MB. This will be your public avatar.
                </FieldDescription>
              )}
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="firstName">First name</FieldLabel>
                <Input
                  id="firstName"
                  name="firstName"
                  placeholder="Jane"
                  autoComplete="given-name"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-10"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                <Input
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  autoComplete="family-name"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="h-10"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                autoComplete="email"
                required
                className="h-10"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <PasswordInput
                id="password"
                name="password"
                placeholder="••••••••"
                autoComplete="new-password"
              />
              <FieldDescription>
                At least 6 characters with 1 uppercase and 1 lowercase letter.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
              <PasswordInput
                id="confirmPassword"
                name="confirmPassword"
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </Field>

            <Field orientation="horizontal" className="items-start">
              <Checkbox id="terms" name="terms" required className="mt-0.5" />
              <FieldLabel htmlFor="terms" className="leading-snug font-normal">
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
            </Field>

            <Button type="submit" className="h-10 w-full">
              Create account
            </Button>

            <FieldSeparator>or continue with</FieldSeparator>

            <Button type="button" variant="outline" className="h-10 w-full gap-2">
              <GoogleIcon />
              Google
            </Button>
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
  )
}
