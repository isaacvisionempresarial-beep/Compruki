import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
export { readAppCallbackUrl, sameCallback } from "@/server/whatsapp/meta-client-webhook-callback";
export function appAccessToken(appId: string, appSecret: string) { return `${appId}|${appSecret}`; }
export async function resolveMetaAppId(env: MetaWaEnv): Promise<string | null> {
  if (env.appId) return env.appId;
  const result = await metaRequest(env, `debug_token?input_token=${encodeURIComponent(env.accessToken)}`, "GET").catch(() => null);
  const data = result?.data; return data && !Array.isArray(data) && data.app_id ? String(data.app_id) : null;
}
