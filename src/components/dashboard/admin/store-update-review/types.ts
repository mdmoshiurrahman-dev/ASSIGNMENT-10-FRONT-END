export type StoreUpdateReviewStatus = "pending" | "rejected";

export type StoreUpdateReviewSeller = {
  name: string;
  email: string;
  image: string | null;
};

export type StoreUpdateReviewRequest = {
  _id: string;
  sellerId: string;
  seller: StoreUpdateReviewSeller;
  storeName: string;
  contactEmail: string;
  status: StoreUpdateReviewStatus;
  createdAt: string;
  updatedAt: string;
  rejectionReason: string | null;
};

export type StoreUpdateReviewMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type AdminStoreUpdateRequestsResponse = {
  success: boolean;
  message?: string;
  data?: StoreUpdateReviewRequest[];
  meta?: StoreUpdateReviewMeta;
};

export type AdminStoreUpdateRequestsFetchResult =
  | {
      status: "ok";
      requests: StoreUpdateReviewRequest[];
      meta: StoreUpdateReviewMeta;
    }
  | {
      status: "error";
      message: string;
    };
