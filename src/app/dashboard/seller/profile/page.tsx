import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  SellerProfile,
  type SellerProfileData,
} from "@/components/dashboard/seller/profile";
import { SellerProfileError } from "@/components/dashboard/seller/profile/seller-profile-error";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type PageData =
  | { status: "ok"; profile: SellerProfileData }
  | { status: "error" };

async function getSellerProfilePageData(): Promise<PageData> {
  const token = await getJwtInServer();
  if (!token) return { status: "error" };

  const profileUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile`;

  try {
    const [profileRes] = await Promise.all([
      fetcher(profileUrl, token, "GET", undefined, "no-store"),
    ]);

    if (!profileRes.ok) {
      console.error("Failed to fetch seller profile page:", profileRes.status);
      return { status: "error" };
    }

    const profileJson = (await profileRes
      .json()
      .catch(() => null)) as SellerProfileData | null;
    if (!profileJson || typeof profileJson !== "object") {
      return { status: "error" };
    }

    return { status: "ok", profile: profileJson };
  } catch (error) {
    console.error("Failed to fetch seller profile page:", error);
    return { status: "error" };
  }
}

export default async function SellerProfilePage() {
  const result = await getSellerProfilePageData();

  return (
    <div className="flex flex-1 flex-col p-4 md:p-6">
      {result.status === "ok" ? (
        <SellerProfile profile={result.profile} />
      ) : (
        <SellerProfileError />
      )}
    </div>
  );
}
