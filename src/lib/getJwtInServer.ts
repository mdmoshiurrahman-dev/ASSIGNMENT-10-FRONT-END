import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const getJwtInServer = async () => {
  try {
    const { token } = await auth.api.getToken({
      headers: await headers(),
    });
    if (token) {
      return token;
    }
    return undefined;
  } catch {
    return undefined;
  }
};
