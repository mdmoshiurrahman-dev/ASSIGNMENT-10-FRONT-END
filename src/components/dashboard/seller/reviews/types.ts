export type ReviewSort = "latest" | "oldest";

export type ReviewRatingFilter = "all" | "1" | "2" | "3" | "4" | "5";

export type RatingDistributionItem = {
  rating: number;
  count: number;
};

export type SellerReviewSummary = {
  totalReviews: number;
  averageRating: number;
  lowRatingCount: number;
  ratingDistribution: RatingDistributionItem[];
};

export type SellerReviewItem = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  product: {
    id: string;
    title: string;
  };
  reviewer: {
    name: string;
    image: string | null;
  };
};

export type SellerReviewSummaryResponse = {
  success: boolean;
  message?: string;
  data?: SellerReviewSummary;
};

export type ReviewsMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type ReviewsResponse = {
  success: boolean;
  message?: string;
  data?: {
    items: SellerReviewItem[];
    meta: ReviewsMeta;
  };
};
