export type SaleSort = "latest" | "oldest";

export type SellerSale = {
  _id: string;
  paidAt: string;
  quantity: 1;
  grossAmount: number;
  commissionAmount: number;
  netEarnings: number;
};

export type SalesMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type SellerSalesResponse = {
  success?: boolean;
  message?: string;
  data?: {
    items?: SellerSale[];
    meta?: SalesMeta;
  };
};

export type SellerSalesFetchResult =
  | { status: "ok"; items: SellerSale[]; meta: SalesMeta }
  | { status: "error"; message: string };
