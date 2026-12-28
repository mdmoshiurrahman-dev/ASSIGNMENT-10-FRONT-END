export type SellerProductStatus = "pending" | "approved" | "rejected";

export type SellerProductFilterStatus = "all" | SellerProductStatus;

export type SellerProduct = {
  _id: string;
  title: string;
  thumbnail: string;
  category: string;
  shortDescription: string;
  tags: string[];
  status: SellerProductStatus;
  regularPrice: number;
  discountPrice: number | null;
  totalSales: number;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SellerProductsMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type SellerProductsResult = {
  products: SellerProduct[];
  meta: SellerProductsMeta;
};

export type SellerProductsResponse = {
  success: boolean;
  message?: string;
  data?: SellerProduct[];
  meta?: SellerProductsMeta;
};

export type SellerProductsFetchResult =
  | ({ status: "ok" } & SellerProductsResult)
  | {
      status: "error";
      message: string;
    };
