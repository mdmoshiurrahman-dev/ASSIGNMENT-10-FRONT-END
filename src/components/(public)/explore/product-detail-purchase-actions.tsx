"use client";

import { useState } from "react";
import { Heart, Loader2, ShieldCheck, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/cn";
import { Input } from "@/components/ui/input";
import { ENVIRONMENTVARIABLES } from "@/app/env";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

type ProductDetailPurchaseActionsProps = {
  id: string;
  whiteList: { status: boolean };
};

export function ProductDetailPurchaseActions({
  id,
  whiteList,
}: ProductDetailPurchaseActionsProps) {
  const { data: session, isPending } = useSession();
  const [isWishlisted, setIsWishlisted] = useState(whiteList.status);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  async function handleBuyNow() {
    const trimmedPhone = phone.trim();
    if (!/^01[3-9]\d{8}$/.test(trimmedPhone)) {
      const message = "Enter a valid 11-digit BD phone number.";
      setPhoneError(message);
      toast.add({
        type: "error",
        description: message,
      });
      return;
    }
    setPhoneError("");

    const token = await getJwtTokenInClient();
    setIsCreatingOrder(true);
    try {
      const res = await fetcher(
        `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/orders`,
        token,
        "POST",
        { productId: id, phone: trimmedPhone },
      );
      const result = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        GatewayPageURL?: string;
      } | null;

      if (!res.ok || !result?.success) {
        toast.add({
          type: "error",
          description: result?.message || "Failed to create order.",
        });
        return;
      }

      if (!result.GatewayPageURL) {
        toast.add({
          type: "error",
          description: "Failed to initiate payment.",
        });
        return;
      }

      window.location.href = result.GatewayPageURL;
    } catch (error) {
      console.error("Failed to create order:", error);
      toast.add({
        type: "error",
        description: "Failed to create order.",
      });
    } finally {
      setIsCreatingOrder(false);
    }
  }

  async function handleWishlistToggle() {
    const token = await getJwtTokenInClient();
    if (!isWishlisted) {
      const whiteListUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/whiteList/set/${id}`;
      const res = await fetcher(whiteListUrl, token as string, "POST");
      const result = await res.json();
      if (result.insertedId) {
        setIsWishlisted(true);
      }
    }
    if (isWishlisted) {
      const whiteListUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/whiteList/delete/${id}`;
      const res = await fetcher(whiteListUrl, token as string, "DELETE");
      const result = await res.json();
      if (result.deletedCount > 0) {
        setIsWishlisted(false);
      }
    }
  }

  if (session?.user.role === "admin") {
    return;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="space-y-1.5">
        <label
          htmlFor={`buyer-phone-${id}`}
          className="text-xs font-medium text-foreground"
        >
          BD Phone Number
        </label>
        <Input
          id={`buyer-phone-${id}`}
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          maxLength={11}
          placeholder="01XXXXXXXXX"
          value={phone}
          onChange={(event) => {
            setPhone(event.target.value);
            if (phoneError) {
              setPhoneError("");
            }
          }}
          disabled={isCreatingOrder}
          aria-invalid={Boolean(phoneError)}
          aria-describedby={phoneError ? `buyer-phone-error-${id}` : undefined}
          className="h-10 rounded-xl"
        />
        {phoneError ? (
          <p
            id={`buyer-phone-error-${id}`}
            className="text-xs text-destructive"
          >
            {phoneError}
          </p>
        ) : null}
      </div>

      <div className="flex gap-2.5">
        <Button
          type="button"
          size="lg"
          className="h-11 flex-1 rounded-xl text-sm font-semibold shadow-sm"
          onClick={handleBuyNow}
          disabled={isPending || isCreatingOrder}
        >
          {isPending || isCreatingOrder ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <ShoppingBag aria-hidden="true" />
          )}
          Buy Now
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          className={cn(
            "h-11 rounded-xl px-3 sm:px-4 cursor-pointer",
            isWishlisted &&
              "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/60 dark:hover:text-rose-200",
          )}
          onClick={handleWishlistToggle}
          disabled={isPending}
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={cn(isWishlisted && "fill-current")}
            aria-hidden="true"
          />
          <span>{isWishlisted ? "Saved" : "Wishlist"}</span>
        </Button>
      </div>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <ShieldCheck
          className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
        Secure checkout · Instant access after purchase
      </p>
    </div>
  );
}
