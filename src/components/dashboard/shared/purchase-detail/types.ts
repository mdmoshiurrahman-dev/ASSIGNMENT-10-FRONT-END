export type PurchasePaymentStatus = "Paid" | "Pending" | "Failed" | "Cancelled";

export type PurchaseDetailData = {
  orderId: string;
  paymentStatus: PurchasePaymentStatus;
  paidAt: string | null;
  product: {
    id: string;
    title: string;
    category: string;
    thumbnail: string;
    fileType: string;
    fileSize: number;
    isDeleted: boolean;
  };
  seller: {
    name: string;
    email: string;
  };
  pricing: {
    subtotal: number;
    discountTotal: number;
    finalAmount: number;
    phone: string;
  };
  payment: {
    tranId: string;
    gateway: string;
    amount: number;
    currency: string;
    status: string;
    validatedAt: string | null;
    bankTranId: string | null;
    cardType: string | null;
    cardBrand: string | null;
  };
};

export type PurchaseReview = {
  _id: string;
  productId: string;
  reviewerId: string;
  rating: number;
  comment: string;
  updatedAt: string;
};
