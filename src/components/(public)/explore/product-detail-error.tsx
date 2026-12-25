import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

type ProductDetailErrorProps = {
  title: string;
  message: string;
};

export function ProductDetailError({ title, message }: ProductDetailErrorProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <AlertCircle className="size-5" aria-hidden="true" />
      </span>
      <h1 className="mt-4 text-lg font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{message}</p>
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href="/explore" />}
        className="mt-5 rounded-xl"
      >
        <ArrowLeft aria-hidden="true" />
        Back to Explore
      </Button>
    </div>
  );
}
