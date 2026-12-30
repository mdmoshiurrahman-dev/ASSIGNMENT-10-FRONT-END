import type { OrderPaymentStatus } from "../types";

export type BuyerAccountStatus = "Active" | "Blocked";

export type PaymentRecordStatus =
  | "Initiated"
  | "Validated"
  | "Failed"
  | "Cancelled";

export type PaymentRiskLevel = "Low" | "Medium" | "High";

export type AdminOrderDetail = {
  orderId: string;
  paymentStatus: OrderPaymentStatus;
  createdAt: string;
  paidAt: string | null;
  updatedAt: string;
  phone: string;
  buyer: {
    id: string;
    name: string;
    email: string;
    image: string | null;
    status: BuyerAccountStatus;
  };
  product: {
    id: string;
    title: string;
    category: string;
    thumbnail: string | null;
    fileType: string;
    fileSize: number;
    isDeleted: boolean;
  };
  seller: {
    id: string;
    name: string;
    storeName: string;
    email: string;
    image: string | null;
  };
  pricing: {
    regularPrice: number;
    discountPrice: number | null;
    subtotal: number;
    discountTotal: number;
    finalAmount: number;
    commissionRate: number;
    commissionAmount: number;
    netEarnings: number;
  };
  payment: {
    tranId: string;
    gateway: string;
    amount: number;
    currency: string;
    status: PaymentRecordStatus;
    validatedAt: string | null;
    bankTranId: string | null;
    cardType: string | null;
    cardBrand: string | null;
    storeAmount: number | null;
    riskLevel: PaymentRiskLevel | null;
  } | null;
};

export type AdminOrderDetailResponse = {
  success: boolean;
  message: string;
  data: AdminOrderDetail | null;
};
