"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { useSession } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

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
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

const topics = [
  { value: "account", label: "Account & sign-in" },
  { value: "payment", label: "Payments & orders" },
  { value: "download", label: "Downloads & files" },
  { value: "selling", label: "Selling & payouts" },
  { value: "reviews", label: "Reviews & moderation" },
  { value: "other", label: "Other" },
];

export function SupportTicketForm() {
  const router = useRouter();
  const { data: session } = useSession();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session?.user) {
      router.push("/login");
      return;
    }

    if (submitting) {
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData(event.currentTarget);
      const payload = {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        topic: String(formData.get("topic")),
        orderId: String(formData.get("orderId") ?? ""),
        message: String(formData.get("message") ?? ""),
      };
      console.log(payload)
      const token = await getJwtTokenInClient();
      const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/support-tickets`;
      const res = await fetcher(url, token, "POST", payload);
      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
        insertedId?: string;
      };
      console.log(json);
      if (!res.ok || !json.success || !json.insertedId) {
        toast.add({
          title: "Could not submit ticket",
          description: json.message ?? "Please try again.",
          type: "error",
        });
        return;
      }

      toast.add({
        title: "Support ticket submitted",
        description: json.message ?? "We'll get back to you shortly.",
        type: "success",
      });
      setSubmitted(true);
    } catch {
      toast.add({
        title: "Could not submit ticket",
        description: "Network error. Please try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl">Submit a support ticket</CardTitle>
        <CardDescription>
          Tell us what happened and we&apos;ll take it from there.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-chart-3/10 text-chart-3">
              <CheckCircle2 className="size-6" />
            </span>
            <h3 className="text-lg font-semibold">Ticket received</h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              Thanks for reaching out. We&apos;ll reply to your email within
              24–48 business hours. Keep your Order ID handy in case we ask for
              it.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <FieldGroup className="gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Jane Doe"
                    autoComplete="name"
                    required
                    className="h-10"
                  />
                </Field>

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
              </div>

              <Field>
                <FieldLabel htmlFor="topic">Topic</FieldLabel>
                <Select name="topic" required>
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {topics.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="orderId">
                  Order / Transaction ID{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </FieldLabel>
                <Input
                  id="orderId"
                  name="orderId"
                  placeholder="e.g. ORD-12345 or tranId"
                  className="h-10"
                />
                <FieldDescription>
                  Include this for payment or download issues.
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="message">Message</FieldLabel>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Describe what happened, what you expected, and any error messages you saw."
                  required
                  rows={5}
                />
              </Field>

              <Button
                type="submit"
                disabled={submitting}
                className="h-10 w-full"
              >
                {submitting ? "Submitting..." : "Submit ticket"}
              </Button>
            </FieldGroup>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
