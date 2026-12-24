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
  tags: string[];
  sellerName: string;
  regularPrice: number;
  discountPrice: number | null;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
};

export type ExploreProductsMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type ExploreProductsResponse = {
  success: true;
  message: string;
  data: ExploreProduct[];
  meta: ExploreProductsMeta;
};
