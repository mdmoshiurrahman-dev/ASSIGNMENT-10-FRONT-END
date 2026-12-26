export type ProductDetailReview = {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  isVerifiedPurchase: boolean;
};

export type ProductDetail = {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  previewImages: string[];
  regularPrice: number;
  discountPrice: number | null;
  sellerName: string;
  averageRating: number;
  reviewCount: number;
  tags: string[];
  fileType: string;
  fileSize: number;
  updatedAt: string;
  reviews: ProductDetailReview[];
};

export type ProductDetailResponse = {
  success: boolean;
  message: string;
  data?: ProductDetail;
};

export type ProductPaymentStatus = {
  paid: boolean;
  _id: string | null;
  paidAt: string | null;
};
