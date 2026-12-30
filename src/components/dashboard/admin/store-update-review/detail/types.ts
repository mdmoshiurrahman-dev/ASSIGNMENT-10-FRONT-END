export type StoreUpdateReviewDetailStatus =
  | "pending"
  | "approved"
  | "rejected";

export type StoreUpdateReviewDetailRequest = {
  _id: string;
  sellerId: string;
  status: StoreUpdateReviewDetailStatus;
  rejectionReason: string | null;
  storeName?: string;
  storeDescription?: string;
  contactEmail?: string;
  plannedProducts?: string;
  socialLinks?: string[];
  image?: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminStoreUpdateRequestDetailResponse = {
  success: boolean;
  message?: string;
  data?: StoreUpdateReviewDetailRequest;
};
