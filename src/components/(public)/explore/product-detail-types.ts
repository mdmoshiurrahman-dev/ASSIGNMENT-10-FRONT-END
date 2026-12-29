export type ProductDetailReview = {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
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
  sellerId?: string;
  sellerName: string;
  tags: string[];
  fileType: string;
  fileSize: number;
  updatedAt: string;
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
