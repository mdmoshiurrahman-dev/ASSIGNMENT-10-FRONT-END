import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  ApplicationApplicantCard,
  ApplicationDetailError,
  ApplicationDetailHeader,
  ApplicationReviewActions,
  ApplicationReviewInfoCard,
  ApplicationStoreCard,
  BackToApplicationsButton,
  type AdminSellerApplicationDetail,
  type AdminSellerApplicationDetailResponse,
} from "@/components/dashboard/admin/applications";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type ApplicationDetailResult =
  | { status: "ok"; application: AdminSellerApplicationDetail }
  | { status: "not-found" }
  | { status: "error" };

async function getApplicationDetail(
  id: string,
): Promise<ApplicationDetailResult> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/seller-applications/${encodeURIComponent(id)}`;
  const token = await getJwtInServer();

  try {
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (res.status === 400 || res.status === 404) {
      return { status: "not-found" };
    }

    if (!res.ok) {
      return { status: "error" };
    }

    const json = (await res
      .json()
      .catch(() => null)) as AdminSellerApplicationDetailResponse | null;

    if (!json?.success || !json.data) {
      return { status: "error" };
    }

    return { status: "ok", application: json.data };
  } catch (error) {
    console.error("Failed to fetch Seller application details:", error);
    return { status: "error" };
  }
}

type AdminSellerApplicationDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminSellerApplicationDetailsPage({
  params,
}: AdminSellerApplicationDetailsPageProps) {
  const { id } = await params;
  const result = await getApplicationDetail(id);

  if (result.status === "not-found") {
    return (
      <ApplicationDetailError
        title="Application not found"
        message="This Seller application does not exist or the link is not valid."
      />
    );
  }

  if (result.status === "error") {
    return (
      <ApplicationDetailError
        title="Could not load application"
        message="Something went wrong while loading this Seller application. Please try again."
      />
    );
  }

  const { application } = result;

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackToApplicationsButton />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto_auto]">
        <ApplicationDetailHeader
          application={application}
          className="lg:col-start-1 lg:row-start-1"
        />

        {application.status === "pending" ? (
          <ApplicationReviewActions
            applicationId={application._id}
            storeName={application.storeName}
            applicantStatus={application.user?.status ?? null}
            className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start"
          />
        ) : (
          <ApplicationReviewInfoCard
            application={application}
            className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start"
          />
        )}

        <ApplicationStoreCard
          application={application}
          className="lg:col-start-1 lg:row-start-2"
        />

        <ApplicationApplicantCard
          application={application}
          className="lg:col-start-1 lg:row-start-3"
        />
      </div>
    </div>
  );
}
