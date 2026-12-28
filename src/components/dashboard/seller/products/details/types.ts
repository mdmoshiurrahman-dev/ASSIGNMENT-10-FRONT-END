import type { SellerProduct, SellerProductsMeta } from "../types";

export type SellerProductDigitalFile = {
  originalFilename: string;
  resourceType: string;
  size: number;
};

export type SellerProductDetail = SellerProduct & {
  fullDescription: string;
  previewImages: string[];
  digitalFile: SellerProductDigitalFile;
};

export type SellerProductDetailResponse = {
  success: boolean;
  message?: string;
  data?: SellerProductDetail;
};

export type DeleteSellerProductResponse = {
  success?: boolean;
  message?: string;
  data?: {
    mode?: "soft" | "hard";
    orderCount?: number;
  };
};

export type SellerOrderPaymentStatus =
  | "Paid"
  | "Pending"
  | "Failed"
  | "Cancelled";

export type SellerOrderFilterStatus = "all" | "paid" | "pending" | "failed";

export type SellerOrderBuyer = {
  name: string;
  email: string;
};

export type SellerOrder = {
  _id: string;
  buyer: SellerOrderBuyer;
  paymentStatus: SellerOrderPaymentStatus;
  finalAmount: number;
  createdAt: string;
  paidAt: string | null;
};

export type SellerOrdersMeta = SellerProductsMeta;

export type SellerOrdersResult = {
  orders: SellerOrder[];
  meta: SellerOrdersMeta;
};

export type SellerOrderFilters = {
  status: SellerOrderFilterStatus;
  page: number;
};

export type SellerOrdersResponse = {
  success: boolean;
  message?: string;
  data?: SellerOrder[];
  meta?: SellerOrdersMeta;
};
