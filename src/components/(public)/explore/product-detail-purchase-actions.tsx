"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Loader2, ShieldCheck, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/cn";

type ProductDetailPurchaseActionsProps = {
  productTitle: string;
  initialWishlisted: boolean;
};

export function ProductDetailPurchaseActions({
  productTitle,
  initialWishlisted,
}: ProductDetailPurchaseActionsProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [isWishlisted, setIsWishlisted] = useState(initialWishlisted);

  function handleBuyNow() {
    if (isPending) return;

    const user = session?.user;

    if (!user) {
      router.push("/register");
      return;
    }

    if (user.role === "admin") {
      toast.add({
        type: "error",
        title: "Admins cannot purchase products",
        description: "Please use a buyer or seller account to check out.",
      });
      return;
    }

    router.push("/checkout");
  }

  function handleWishlistToggle() {
    if (isPending) return;

    const user = session?.user;

    if (!user) {
      router.push("/register");
      return;
    }

    if (user.role === "admin") {
      toast.add({
        type: "error",
        title: "Wishlist is unavailable for admins",
        description: "Sign in as a buyer or seller to save products.",
      });
      return;
    }

    const nextState = !isWishlisted;
    setIsWishlisted(nextState);

    toast.add({
      type: "success",
      title: nextState ? "Added to wishlist" : "Removed from wishlist",
      description: nextState
        ? `${productTitle} is saved to your wishlist.`
        : `${productTitle} was removed from your wishlist.`,
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2.5">
        <Button
          type="button"
          size="lg"
          className="h-11 flex-1 rounded-xl text-sm font-semibold shadow-sm"
          onClick={handleBuyNow}
          disabled={isPending}
        >
          {isPending ? (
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
            "h-11 rounded-xl px-3 sm:px-4",
            isWishlisted &&
              "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/60 dark:hover:text-rose-200",
          )}
          onClick={handleWishlistToggle}
          disabled={isPending}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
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
