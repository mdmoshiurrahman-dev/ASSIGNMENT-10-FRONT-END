"use client";

import {
  Calendar,
  Check,
  Clock,
  Copy,
  Fingerprint,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ProfilePhotoUpload } from "@/components/dashboard/shared/profile-photo-upload";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";
import { uploadImageToImgBB } from "@/lib/imgbb";

type BuyerProfileUser = {
  id: string;
  name: string;
  email: string;
  image: string;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

const PROFILE_ENDPOINT = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/buyer/profile`;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PM";

  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

function formatDate(iso: string, includeTime = false): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(includeTime ? { hour: "numeric", minute: "2-digit" } : {}),
  }).format(date);
}

export function BuyerProfile({ user }: { user: BuyerProfileUser }) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const isDirty =
    name !== user.name || image !== user.image || selectedFile !== null;

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    setIsSaving(true);
    try {
      const token = await getJwtTokenInClient();
      if (!token) {
        toast.add({
          type: "error",
          description: "Please sign in again.",
        });
        return;
      }

      let imageUrl: string | null = image || null;

      if (selectedFile) {
        const uploadedUrl = await uploadImageToImgBB(selectedFile);
        if (!uploadedUrl) {
          toast.add({
            type: "error",
            description: "Image upload failed. Please try again.",
          });
          return;
        }
        imageUrl = uploadedUrl;
      }

      const res = await fetcher(PROFILE_ENDPOINT, token, "PATCH", {
        name: trimmedName,
        image: imageUrl,
      });
      const result = await res.json();

      if (res.ok && result.modifiedCount > 0) {
        toast.add({
          type: "success",
          description: "Profile updated successfully.",
        });
        setSelectedFile(null);
        router.refresh();
      } else {
        toast.add({
          type: "error",
          description: result.message || "No changes were saved.",
        });
      }
    } catch {
      toast.add({
        type: "error",
        description: "Something went wrong while saving your profile.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  function handleReset() {
    setName(user.name);
    setImage(user.image);
    setSelectedFile(null);
  }

  async function handleCopyId() {
    try {
      await navigator.clipboard.writeText(user.id);
      setCopied(true);
      toast.add({
        type: "success",
        description: "User ID copied to clipboard.",
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.add({
        type: "error",
        description: "Could not copy User ID.",
      });
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground">
          Manage your display name and profile photo, and review your account
          details.
        </p>
      </div>

      {/* Summary Banner */}
      <Card className="overflow-hidden border-border/80 bg-gradient-to-br from-card via-card to-muted/40 py-0">
        <CardContent className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar className="size-11 shrink-0 ring-2 ring-primary/15 sm:size-12">
              {image ? (
                <AvatarImage src={image} alt={name || "Profile"} />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {getInitials(name)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight sm:text-lg">
                {name || "Your profile"}
              </h2>
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-md border border-border/70 bg-background/70 px-2.5 py-1.5 text-xs text-muted-foreground">
            <Calendar className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Member since {formatDate(user.createdAt)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Editable Profile Details */}
      <form onSubmit={handleSave}>
        <Card className="border-border/80">
          <CardHeader>
            <CardTitle>Profile Details</CardTitle>
            <CardDescription>
              Only your display name and profile photo can be updated.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="buyer-name">Full Name</FieldLabel>
                <Input
                  id="buyer-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="h-10 max-w-md"
                  disabled={isSaving}
                  required
                />
                <FieldDescription>
                  This is the name displayed across your account and reviews.
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="buyer-photo">Profile Photo</FieldLabel>
                <ProfilePhotoUpload
                  id="buyer-photo"
                  value={image}
                  initials={getInitials(name)}
                  onChange={setImage}
                  onFileSelect={setSelectedFile}
                  disabled={isSaving}
                />
              </Field>
            </FieldGroup>
          </CardContent>

          <CardFooter className="flex items-center justify-end gap-2 border-t border-border/60 pt-4">
            <Button
              type="button"
              variant="ghost"
              disabled={!isDirty || isSaving}
              onClick={handleReset}
              className="h-10 px-4"
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Reset
            </Button>
            <Button
              type="submit"
              disabled={!isDirty || !name.trim() || isSaving}
              className="h-10 px-4"
            >
              {isSaving ? (
                <Loader2
                  className="animate-spin"
                  data-icon="inline-start"
                  aria-hidden="true"
                />
              ) : (
                <Save data-icon="inline-start" aria-hidden="true" />
              )}
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* Read-Only Account Details */}
      <Card className="border-border/80">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle>Account Details</CardTitle>
          </div>
          <CardDescription>
            These fields are read-only and managed automatically by PixelMart.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Fingerprint className="size-3.5" aria-hidden="true" />
                User ID
              </dt>
              <dd className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-sm font-medium text-foreground">
                  {user.id}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleCopyId}
                  aria-label="Copy User ID"
                  className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
                >
                  {copied ? (
                    <Check className="size-3.5 text-[#059669]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </Button>
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Mail className="size-3.5" aria-hidden="true" />
                Email Address
              </dt>
              <dd className="truncate text-sm font-medium text-foreground">
                {user.email}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <UserRound className="size-3.5" aria-hidden="true" />
                Role
              </dt>
              <dd>
                <Badge
                  variant="outline"
                  className="h-6 border-primary/20 bg-primary/10 px-2.5 text-xs font-medium capitalize text-primary"
                >
                  {user.role}
                </Badge>
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Account Status
              </dt>
              <dd>
                <Badge
                  variant="outline"
                  className="h-6 gap-1.5 border-[#059669]/20 bg-[#ECFDF5] px-2.5 text-xs font-medium capitalize text-[#059669] dark:border-[#34D399]/20 dark:bg-[#064E3B]/40 dark:text-[#34D399]"
                >
                  <span
                    className="size-1.5 rounded-full bg-current"
                    aria-hidden="true"
                  />
                  {user.status}
                </Badge>
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Calendar className="size-3.5" aria-hidden="true" />
                Created Date
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {formatDate(user.createdAt, true)}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border border-border/60 bg-muted/25 p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <Clock className="size-3.5" aria-hidden="true" />
                Last Updated
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {formatDate(user.updatedAt, true)}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
