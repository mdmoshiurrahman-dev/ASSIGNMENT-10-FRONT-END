export type SellerSaleDetail = {
  orderId: string;
  paidAt: string;
  product: {
    id: string;
    title: string;
    category: string;
    thumbnail: string;
    fileType: string;
    fileSize: number;
    isDeleted: boolean;
  };
  buyer: {
    name: string;
    email: string;
    image: string | null;
  };
  pricing: {
    regularPrice: number;
    discount: number;
    finalAmount: number;
    commissionAmount: number;
    netEarnings: number;
  };
  payment: {
    tranId: string;
    gateway: string;
    validatedAt: string | null;
    bankTranId: string | null;
    cardType: string | null;
    cardBrand: string | null;
  };
};
