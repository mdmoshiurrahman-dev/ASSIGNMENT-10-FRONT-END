"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { signIn } from "@/lib/auth-client";
import { toast } from "../ui/toast";
import { Spinner } from "../ui/spinner";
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
  );
}
const GoogleLogin = () => {
  const [loading, setLoading] = useState(false);
  const handelGoogleSignIn = async () => {
    setLoading(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (error) {
      setLoading(false);
      toast.add({
        type: "error",
        description: error.message,
      });
    }
    setLoading(false);
  };

  return (
    <>
      <Button
        onClick={handelGoogleSignIn}
        type="button"
        variant="outline"
        className="h-10 w-full cursor-pointer gap-2"
      >
        <GoogleIcon />
        {loading ? <Spinner /> : "Google"}
      </Button>
    </>
  );
};

export default GoogleLogin;
