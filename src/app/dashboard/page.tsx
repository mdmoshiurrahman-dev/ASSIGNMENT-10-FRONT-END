import { getSessionFormServer } from "@/lib/getSessionFormServer";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSessionFormServer();
  redirect(`/dashboard/${session?.user.role}`);
}
