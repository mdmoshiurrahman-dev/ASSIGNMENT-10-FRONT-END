export type ProductStatus = "pending" | "approved" | "rejected";

export type ProductFilterStatus = "all" | ProductStatus;

export type AdminProductSeller = {
  name: string;
  email: string;
};

export type AdminProduct = {
  _id: string;
  title: string;
  category: string;
  status: ProductStatus;
  createdAt: string;
  seller: AdminProductSeller;
};

export type ProductsMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type AdminProductsResult = {
  products: AdminProduct[];
  meta: ProductsMeta;
};

export type AdminProductsResponse = {
  success: boolean;
  message?: string;
  data?: AdminProduct[];
  meta?: ProductsMeta;
};

export type AdminProductsFetchResult =
  | ({ status: "ok" } & AdminProductsResult)
  | {
      status: "error";
      message: string;
    };

export type AdminProductDetailSeller = {
  _id: string;
  name: string;
  email: string;
  image: string | null;
};

export type AdminProductDigitalFile = {
  url: string;
  publicId: string;
  resourceType: string;
  originalFilename: string;
  size: number;
};

export type AdminProductDetail = {
  _id: string;
  sellerId: string;
  seller: AdminProductDetailSeller;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  previewImages: string[];
  digitalFileUrl: AdminProductDigitalFile;
  regularPrice: number;
  discountPrice: number | null;
  effectivePrice: number;
  tags: string[];
  status: ProductStatus;
  rejectionReason: string | null;
  deletionLabel: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminProductDetailResponse = {
  success: boolean;
  message?: string;
  data?: AdminProductDetail;
};

export type AdminProductDetailResult =
  | {
      status: "ok";
      product: AdminProductDetail;
    }
  | {
      status: "not-found";
    }
  | {
      status: "error";
      message: string;
    };
