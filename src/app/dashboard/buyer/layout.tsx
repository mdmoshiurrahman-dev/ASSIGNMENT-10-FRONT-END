import { RequireRole } from "@/components/dashboard/role-guard/requireRole";
import type { ReactNode } from "react";

const layout = async ({ children }: { children: ReactNode }) => {
  await RequireRole('buyer');
  return children;
};

export default layout;
