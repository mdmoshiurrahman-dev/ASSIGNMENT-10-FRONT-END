export type OrderPaymentStatus = "Pending" | "Paid" | "Failed" | "Cancelled";

export type OrderFilterStatus = "all" | "paid" | "failed" | "cancelled";

export type AdminOrderBuyer = {
  name: string;
  email: string;
};

export type AdminOrderProduct = {
  title: string;
  category: string;
};

export type AdminOrderSeller = {
  name: string;
};

export type AdminOrder = {
  _id: string;
  buyer: AdminOrderBuyer;
  product: AdminOrderProduct;
  seller: AdminOrderSeller;
  finalAmount: number;
  paymentStatus: OrderPaymentStatus;
  createdAt: string;
  paidAt: string | null;
};

export type OrdersMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type OrdersStats = {
  total: number;
  paid: number;
  failed: number;
  cancelled: number;
};

export type AdminOrdersResponse = {
  success: boolean;
  message?: string;
  data?: AdminOrder[];
  meta?: OrdersMeta;
  stats?: OrdersStats;
};

export type AdminOrdersFetchResult =
  | {
      status: "ok";
      orders: AdminOrder[];
      meta: OrdersMeta;
      stats: OrdersStats;
    }
  | {
      status: "error";
      message: string;
    };
