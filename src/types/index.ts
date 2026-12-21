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

export interface AdminUserDetail {
  _id: string;
  name: string;
  email: string;
  image: string | null;
  role: "buyer" | "seller" | "admin";
  status: "active" | "blocked";
  phone: string | null;
  bio: string | null;
  storeName: string | null;
  storeDescription: string | null;
  contactEmail: string | null;
  isVerifiedSeller: boolean;
  verificationStatus: "none" | "pending" | "approved" | "rejected";
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserDetailResponse {
  success: boolean;
  message?: string;
  data: AdminUserDetail;
}

export type SellerApplicationStatus = "pending" | "approved" | "rejected";

export interface SellerApplication {
  _id: string;
  userId: string;
  storeName: string;
  storeDescription: string;
  contactEmail: string;
  plannedProducts: string;
  socialLinks: string[];
  termsAccepted: boolean;
  status: SellerApplicationStatus;
  rejectionReason: string | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SellerApplicationResponse {
  success: boolean;
  message?: string;
  data: SellerApplication | null;
}
