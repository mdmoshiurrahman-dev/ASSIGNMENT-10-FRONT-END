import { RequireRole } from "@/components/dashboard/role-guard/requireRole";
import React, { ReactNode } from "react";

const layout = async ({ children }: { children: ReactNode }) => {
  await RequireRole("admin");
  return children;
};

export default layout;
