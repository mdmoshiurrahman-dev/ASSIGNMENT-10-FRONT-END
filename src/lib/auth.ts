import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { ENVIRONMENTVARIABLES } from "@/app/env";
import { jwt } from "better-auth/plugins";
const client = new MongoClient(
  ENVIRONMENTVARIABLES.mongodbConnection as string,
);
const db = client.db("pixelMart");

export const auth = betterAuth({
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5, //5 min
      strategy: "jwt",
    },
  },
  baseURL: ENVIRONMENTVARIABLES.betterAuthUrl,
  socialProviders: {
    google: {
      clientId: ENVIRONMENTVARIABLES.googleClientId as string,
      clientSecret: ENVIRONMENTVARIABLES.googleClientSecret as string,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "buyer",
        input: false,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
        input: false,
      },
    },
  },
});
