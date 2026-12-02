import type { MetaWaEnv } from "@/server/whatsapp/env-types";
export function readMetaWaEnv(): Partial<MetaWaEnv> {
  return {
    accessToken: process.env.META_WA_ACCESS_TOKEN?.trim() || undefined, phoneNumberId: process.env.META_WA_PHONE_NUMBER_ID?.trim() || undefined,
    businessAccountId: process.env.META_WA_WABA_ID?.trim() || undefined, verifyToken: process.env.META_WA_VERIFY_TOKEN?.trim() || undefined,
    appSecret: process.env.META_WA_APP_SECRET?.trim() || undefined, appId: process.env.META_WA_APP_ID?.trim() || undefined,
    graphVersion: process.env.META_WA_GRAPH_VERSION?.trim() || "v22.0",
  };
}
