import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { ENVIRONMENTVARIABLES } from "@/app/env";

const client = new MongoClient(
  ENVIRONMENTVARIABLES.mongodbConnection as string,
);
const db = client.db('pixelMart');

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
});
