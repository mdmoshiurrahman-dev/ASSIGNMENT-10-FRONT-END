export type ExploreSort =
  | "recent"
  | "price_asc"
  | "price_desc"
  | "best_selling";

export type ExploreState = {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  rating: string;
  fileType: string;
  sort: ExploreSort;
  page: number;
};

export type ExploreProduct = {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  sellerName: string;
  isVerifiedSeller: boolean;
  regularPrice: number;
  discountPrice: number | null;
  effectivePrice: number;
  averageRating: number;
  reviewCount: number;
  fileType: string;
  software: string;
  assetType: string;
  totalSales: number;
  createdAt: string;
  status: "Approved";
};
