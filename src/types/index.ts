export interface AdminUsersMeta {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
}

export interface AdminUserDocument {
  data: {
    _id: string;
    name: string;
    email: string;
    role: "buyer" | "seller" | "admin";
    status: "active" | "blocked";
  }[];
  meta: AdminUsersMeta;
  message: string;
  success: boolean;
}
