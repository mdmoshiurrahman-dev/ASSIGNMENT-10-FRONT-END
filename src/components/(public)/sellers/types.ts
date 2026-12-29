import type {
  ExploreProduct,
  ExploreProductsMeta,
} from "@/components/(public)/explore/types";

export type SellerStats = {
  totalProducts: number;
  totalSales: number;
  averageRating: number;
  totalReviews: number;
};

export type SellerProfileData = {
  id: string;
  name: string;
  image: string | null;
  storeName: string;
  storeDescription: string;
  contactEmail: string;
  plannedProducts: string;
  socialLinks: string[];
  isVerifiedSeller: boolean;
  joinedAt: string;
  stats?: SellerStats;
};

export type SellerProfileResponse = {
  success: true;
  message: string;
  data: SellerProfileData;
};

export type SellerProductsResponse = {
  success: true;
  message: string;
  data: ExploreProduct[];
  meta: ExploreProductsMeta;
};
