import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

export function appAccessToken(appId: string, appSecret: string) {
  return `${appId}|${appSecret}`;
}

export async function resolveMetaAppId(env: MetaWaEnv): Promise<string | null> {
  if (env.appId) return env.appId;
  try {
    const result = await metaRequest(
      env,
      `debug_token?input_token=${encodeURIComponent(env.accessToken)}`,
      "GET",
    );
    const data = result.data;
    if (data && !Array.isArray(data) && data.app_id) return String(data.app_id);
  } catch {
    return null;
  }
  return null;
}

export function sameCallback(left: string, right: string) {
  try {
    const a = new URL(left);
    const b = new URL(right);
    const path = (url: URL) => url.pathname.replace(/\/$/, "") || "/";
    return a.origin === b.origin && path(a) === path(b);
  } catch {
    return left === right;
  }
}

export async function readAppCallbackUrl(env: MetaWaEnv, appId: string, token: string) {
  try {
    const listed = await metaRequest(env, `${appId}/subscriptions`, "GET", undefined, token);
    const rows = Array.isArray(listed.data) ? listed.data : [];
    return rows.find((row) => row.object === "whatsapp_business_account")?.callback_url?.trim() || "";
  } catch {
    return null;
  }
}
