import { notFound } from "next/navigation";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  StoreUpdateReviewDetailHeader,
  StoreUpdateReviewRequestedChangesCard,
  StoreUpdateReviewReviewPanel,
  type AdminStoreUpdateRequestDetailResponse,
  type StoreUpdateReviewDetailRequest,
} from "@/components/dashboard/admin/store-update-review/detail";
import { BackButton } from "@/components/dashboard/admin/users/back-to-users-button";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

async function getStoreUpdateRequestDetail(
  id: string,
): Promise<StoreUpdateReviewDetailRequest | null> {
  const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/admin/store-update-requests/${encodeURIComponent(id)}`;

  try {
    const token = await getJwtInServer();
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (!res.ok) {
      return null;
    }

    const json = (await res
      .json()
      .catch(() => null)) as AdminStoreUpdateRequestDetailResponse | null;

    if (!json?.success || !json.data) {
      return null;
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch store update request detail:", error);
    return null;
  }
}

type AdminStoreUpdateReviewDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminStoreUpdateReviewDetailsPage({
  params,
}: AdminStoreUpdateReviewDetailsPageProps) {
  const { id } = await params;
  const request = await getStoreUpdateRequestDetail(id);

  if (!request) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <BackButton path="/dashboard/admin/store-update-review" />

      <StoreUpdateReviewDetailHeader sellerId={request.sellerId} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <StoreUpdateReviewRequestedChangesCard request={request} />

        <div className="lg:sticky lg:top-6">
          <StoreUpdateReviewReviewPanel
            requestId={request._id}
            status={request.status}
            rejectionReason={request.rejectionReason}
          />
        </div>
      </div>
    </div>
  );
}
