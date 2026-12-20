export interface AdminUserDocument {
  data: {
    _id: string;
    name: string;
    email: string;
    role: "buyer" | "seller" | "admin";
    status: "active" | "blocked";
  }[];
  message: string;
  success: boolean;
}
