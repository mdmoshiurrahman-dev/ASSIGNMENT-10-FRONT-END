import { authClient } from "./auth-client";

export const getJwtTokenInClient = async () => {
  const { data, error } = await authClient.token();
  if (error) {
    console.log(error);
  } else {
    return data.token;
  }
};
