import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import type { SellerApplication } from "@/types";

type StepDot = "done" | "pending" | "approved" | "rejected";

type HistoryStep = {
  label: string;
  date?: string | null;
  hint?: string;
  dot: StepDot;
};

const dotStyles: Record<StepDot, string> = {
  done: "bg-[#059669]",
  pending: "bg-[#D97706]",
  approved: "bg-[#059669]",
  rejected: "bg-destructive",
};

function getSteps(application: SellerApplication | null): HistoryStep[] {
  if (!application) {
    return [];
  }

  const steps: HistoryStep[] = [
    {
      label: "Submitted",
      date: formatDateTime(application.createdAt),
      dot: "done",
    },
  ];

  if (application.status === "pending") {
    steps.push({
      label: "Under review",
      hint: "Waiting for Admin review",
      dot: "pending",
    });
  }

  if (application.status === "rejected") {
    steps.push(
      {
        label: "Reviewed",
        date: formatDateTime(application.reviewedAt ?? application.updatedAt),
        dot: "done",
      },
      {
        label: "Rejected",
        date: formatDateTime(application.reviewedAt),
        dot: "rejected",
      },
    );
  }

  if (application.status === "approved") {
    steps.push(
      {
        label: "Reviewed",
        date: formatDateTime(application.reviewedAt ?? application.updatedAt),
        dot: "done",
      },
      {
        label: "Approved",
        date: formatDateTime(application.reviewedAt),
        dot: "approved",
      },
    );
  }

  return steps;
}

type SellerApplicationHistoryProps = {
  application: SellerApplication | null;
  className?: string;
};

export function SellerApplicationHistory({
  application,
  className,
}: SellerApplicationHistoryProps) {
  const steps = getSteps(application);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-base">
          {application ? "Application History" : "How it works"}
        </CardTitle>
        <CardDescription>
          {application
            ? "Key dates for this application."
            : "Three simple steps to become a Seller."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {application ? (
          <ol className="flex flex-col gap-4">
            {steps.map((step) => (
              <li key={step.label} className="flex gap-3">
                <span
                  className={cn(
                    "mt-1.5 size-2.5 shrink-0 rounded-full",
                    dotStyles[step.dot],
                  )}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-medium">{step.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {step.date ?? step.hint}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="flex list-decimal flex-col gap-3 pl-4 text-sm text-muted-foreground">
            <li>Fill in your store details and submit.</li>
            <li>An Admin reviews your application.</li>
            <li>You get Seller access after approval.</li>
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
