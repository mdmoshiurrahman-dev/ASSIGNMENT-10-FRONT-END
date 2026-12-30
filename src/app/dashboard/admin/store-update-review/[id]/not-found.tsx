import { StoreUpdateReviewDetailFallback } from "@/components/dashboard/admin/store-update-review/detail";

export default function AdminStoreUpdateReviewDetailsNotFound() {
  return (
    <StoreUpdateReviewDetailFallback
      title="Store update request not found"
      message="This store update request does not exist or the link is not valid."
    />
  );
}
