import type { MetaWaEnv } from "@/server/whatsapp/env-read";
import { metaWaConfigured, readMetaWaEnv } from "@/server/whatsapp/env-read";

export function metaWaEnvSummary(env: Partial<MetaWaEnv> = readMetaWaEnv()) {
  return {
    accessToken: Boolean(env.accessToken),
    phoneNumberId: Boolean(env.phoneNumberId),
    businessAccountId: Boolean(env.businessAccountId),
    verifyToken: Boolean(env.verifyToken),
    appSecret: Boolean(env.appSecret),
    appId: Boolean(env.appId),
    graphVersion: env.graphVersion || "v22.0",
    ready: metaWaConfigured(env),
  };
}
