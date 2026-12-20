import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const getJwtInServer = async () => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  if (token) {
    return token;
  }
};
