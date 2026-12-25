"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import GoogleLogin from "./GoogleLogin";
import { signIn } from "@/lib/auth-client";
import { toast } from "../ui/toast";
import { Spinner } from "../ui/spinner";

function PasswordInput({
  id,
  name,
  autoComplete,
}: {
  id: string;
  name: string;
  autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <LockKeyhole className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
      <Input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        placeholder=""
        autoComplete={autoComplete}
        required
        className="h-10 pl-9 pr-10"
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

function LoginFormInner() {
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect");
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const data = Object.fromEntries(new FormData(event.currentTarget)) as {
      email: string;
      password: string;
      rememberMe: string;
    };
    const res = await signIn.email({
      email: data.email,
      password: data.password,
      rememberMe: data.rememberMe ? true : false,
    });
    if (res.error) {
      toast.add({
        type: "error",
        description: res.error.message,
      });
      setLoading(false);
    }
    if (res.data?.token) {
      setLoading(false);
      toast.add({
        type: "success",
        description: "Login success",
      });
      router.push(redirectTo ? redirectTo : "/");
    }
  }

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to continue to PixelMart.</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup className="gap-5">
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <div className="relative">
                <Mail className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="h-10 pl-9"
                />
              </div>
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="current-password"
              />
            </Field>

            <Field orientation="horizontal" className="items-center">
              <Checkbox id="rememberMe" name="rememberMe" />
              <FieldLabel htmlFor="rememberMe" className="font-normal">
                Remember me
              </FieldLabel>
            </Field>

            <Button type="submit" className="h-10 w-full">
              {loading ? <Spinner /> : "Sign in"}
            </Button>

            <FieldSeparator>or continue with</FieldSeparator>

            <GoogleLogin />
          </FieldGroup>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create one
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

export { LoginFormInner as LoginForm };
