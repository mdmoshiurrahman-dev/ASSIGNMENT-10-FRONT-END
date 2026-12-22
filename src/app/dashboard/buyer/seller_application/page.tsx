import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  NewApplication,
  PendingApplication,
  RejectedApplication,
  SellerApplicationError,
  SellerApplicationHistory,
} from "@/components/dashboard/buyer/application";
import { UserDemotionFallback } from "@/components/dashboard/buyer/application/accepted-fallback";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import { getSessionFormServer } from "@/lib/getSessionFormServer";
import type { SellerApplication, SellerApplicationResponse } from "@/types";

type ApplicationResult =
  | { status: "ok"; application: SellerApplication | null }
  | { status: "error" };

async function getSellerApplication(userId: string): Promise<ApplicationResult> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller-applications/${encodeURIComponent(userId)}`;
  const token = await getJwtInServer();

  if (!token) {
    return { status: "error" };
  }

  try {
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (!res.ok) {
      return { status: "error" };
    }

    const applicationData = (await res.json()) as SellerApplicationResponse;

    if (!applicationData.success) {
      return { status: "error" };
    }

    return { status: "ok", application: applicationData.data ?? null };
  } catch (error) {
    console.error("Failed to fetch Seller application:", error);
    return { status: "error" };
  }
}

export default async function SellerApplicationPage() {
  const session = await getSessionFormServer();
  const userId = session?.user.id;


  const result = await getSellerApplication(userId as string);

  if (result.status === "error") {
    return (
      <div className="flex flex-1 flex-col p-4 md:p-6">
        <SellerApplicationError />
      </div>
    );
  }

  const { application } = result;

  let content;
  if (!application) {
    content = <NewApplication />;
  } else if (application.status === "pending") {
    content = <PendingApplication application={application} />;
  } else if (application.status === "rejected") {
    content = <RejectedApplication application={application} />;
  } else {
    content = <UserDemotionFallback application={application} />;
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight">Become a Seller</h1>
        <p className="text-sm text-muted-foreground">
          Submit your store details to start selling on PixelMart.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">{content}</div>
        <SellerApplicationHistory
          application={application}
          className="lg:self-start"
        />
      </div>
    </div>
  );
}
