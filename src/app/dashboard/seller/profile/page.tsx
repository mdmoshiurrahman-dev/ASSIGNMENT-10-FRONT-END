import { ENVIRONMENTVARIABLES } from "@/app/env";
import {
  SellerProfile,
  type SellerProfileData,
  type SellerStoreInfoRequest,
} from "@/components/dashboard/seller/profile";
import { SellerProfileError } from "@/components/dashboard/seller/profile/seller-profile-error";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";

type PageData =
  | {
      status: "ok";
      profile: SellerProfileData;
      storeInfo: SellerStoreInfoRequest | null;
    }
  | { status: "error" };

async function getSellerProfilePageData(): Promise<PageData> {
  const token = await getJwtInServer();
  if (!token) return { status: "error" };

  const profileUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile`;
  const storeInfoUrl = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/profile/store-info`;

  try {
    const [profileRes, storeInfoRes] = await Promise.all([
      fetcher(profileUrl, token, "GET", undefined, "no-store"),
      fetcher(storeInfoUrl, token, "GET", undefined, "no-store"),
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

    const storeInfoJson = (await storeInfoRes.json().catch(() => null)) as {
      success?: boolean;
      data?: SellerStoreInfoRequest | null;
    } | null;

    const storeInfo =
      storeInfoRes.ok && storeInfoJson?.success
        ? (storeInfoJson.data ?? null)
        : null;

    return { status: "ok", profile: profileJson, storeInfo };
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
        <SellerProfile profile={result.profile} storeInfo={result.storeInfo} />
      ) : (
        <SellerProfileError />
      )}
    </div>
  );
}
