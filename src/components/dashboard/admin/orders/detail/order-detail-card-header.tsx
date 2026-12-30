import type { LucideIcon } from "lucide-react";

import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type OrderDetailCardHeaderProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function OrderDetailCardHeader({
  icon: Icon,
  title,
  description,
}: OrderDetailCardHeaderProps) {
  return (
    <CardHeader className="flex flex-row items-start gap-3">
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
        aria-hidden="true"
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
    </CardHeader>
  );
}
