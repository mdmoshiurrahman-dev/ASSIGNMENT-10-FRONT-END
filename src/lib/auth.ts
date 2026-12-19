import { betterAuth } from "better-auth/next-app-router";
import { type BetterAuth } from "better-auth";

export const auth = betterAuth({
  /* auth options */
});

export type { BetterAuth };