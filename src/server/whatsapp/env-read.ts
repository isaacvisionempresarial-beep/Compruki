import type { MetaWaEnv } from "@/server/whatsapp/env-types";
import { readMetaWaEnv } from "@/server/whatsapp/env-read-values";
export type { MetaWaEnv };
export { readMetaWaEnv };
export const metaWaConfigured = (env: Partial<MetaWaEnv> = readMetaWaEnv()): boolean => Boolean(env.accessToken && env.phoneNumberId && env.verifyToken && env.appSecret);
export function requireMetaWaEnv(): MetaWaEnv {
  const env = readMetaWaEnv();
  if (!env.accessToken || !env.phoneNumberId || !env.verifyToken || !env.appSecret) throw new Error("Faltan META_WA_ACCESS_TOKEN, META_WA_PHONE_NUMBER_ID, META_WA_VERIFY_TOKEN o META_WA_APP_SECRET.");
  return { accessToken: env.accessToken, phoneNumberId: env.phoneNumberId, businessAccountId: env.businessAccountId || "", verifyToken: env.verifyToken, appSecret: env.appSecret, appId: env.appId || "", graphVersion: env.graphVersion || "v22.0" };
}
