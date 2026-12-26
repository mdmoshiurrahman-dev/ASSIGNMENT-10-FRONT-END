export type PurchaseDateSort = "latest" | "oldest";
export type PurchasePriceSort = "price_asc" | "price_desc" | 'default';

export type PurchaseSort = {
  date: PurchaseDateSort;
  price: PurchasePriceSort | null;
};

export type PurchaseItem = {
  _id: string;
  productId: string;
  productTitle: string;
  category: string;
  sellerName: string;
  finalAmount: number;
  paidAt: string;
  paymentStatus: "Paid";
};

export type MyPurchasesMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type MyPurchasesResult = {
  items: PurchaseItem[];
  meta: MyPurchasesMeta;
};
