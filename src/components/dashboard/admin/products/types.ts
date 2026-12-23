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
