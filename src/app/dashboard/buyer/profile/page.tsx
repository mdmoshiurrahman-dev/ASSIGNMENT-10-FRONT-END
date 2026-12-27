import { BuyerProfile } from "@/components/dashboard/buyer/profile";
import { getSessionFormServer } from "@/lib/getSessionFormServer";

export default async function BuyerProfilePage() {
  const session = await getSessionFormServer();
  const user = session?.user;

  if (!user) {
    return;
  }

  return (
    <div className="flex flex-1 flex-col p-4 md:p-6">
      <BuyerProfile
        user={{
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image ?? "",
          role: user.role ?? "buyer",
          status: user.status ?? "N/A",
          createdAt: String(user.createdAt),
          updatedAt: String(user.updatedAt),
        }}
      />
    </div>
  );
}
