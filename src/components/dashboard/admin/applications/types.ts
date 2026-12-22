export type ApplicationStatus = "pending" | "approved" | "rejected";

export type ApplicationFilterStatus = "all" | ApplicationStatus;

export type ApplicantAccountStatus = "active" | "blocked";

export type AdminSellerApplicationUserSummary = {
  name: string;
  email: string;
};

export type ApplicationApplicant = {
  name: string;
  email: string;
  image: string | null;
  status: ApplicantAccountStatus;
  phone: string | null;
  bio: string | null;
  createdAt: string;
};

export type AdminSellerApplicationListItem = {
  _id: string;
  storeName: string;
  status: ApplicationStatus;
  createdAt: string;
  user: AdminSellerApplicationUserSummary | null;
};

export type AdminSellerApplicationDetail = {
  _id: string;
  userId: string;
  storeName: string;
  storeDescription: string;
  contactEmail: string;
  plannedProducts: string;
  socialLinks: string[];
  termsAccepted: boolean;
  status: ApplicationStatus;
  rejectionReason: string | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
  user: ApplicationApplicant | null;
};

export type ApplicationsMeta = {
  totalCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};

export type AdminSellerApplicationsResponse = {
  success: boolean;
  message?: string;
  data?: AdminSellerApplicationListItem[];
  meta?: ApplicationsMeta;
};

export type AdminSellerApplicationDetailResponse = {
  success: boolean;
  message?: string;
  data?: AdminSellerApplicationDetail;
};

export type AdminSellerApplicationsFetchResult =
  | {
      status: "ok";
      applications: AdminSellerApplicationListItem[];
      meta: ApplicationsMeta;
    }
  | {
      status: "error";
      message: string;
    };
