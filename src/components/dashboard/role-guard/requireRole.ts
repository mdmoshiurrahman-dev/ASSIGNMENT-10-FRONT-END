import { getSessionFormServer } from "@/lib/getSessionFormServer";
import { redirect } from "next/navigation";

export const RequireRole = async (role: "buyer" | "seller" | "admin") => {
   const session = await getSessionFormServer()
  if (role !== session?.user.role) {
    return redirect("/unauthorized");
  }
};
