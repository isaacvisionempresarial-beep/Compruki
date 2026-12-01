import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

export function appAccessToken(appId: string, appSecret: string) { return `${appId}|${appSecret}`; }

export async function resolveMetaAppId(env: MetaWaEnv): Promise<string | null> {
  if (env.appId) return env.appId;
  const result = await metaRequest(env, `debug_token?input_token=${encodeURIComponent(env.accessToken)}`, "GET").catch(() => null);
  const data = result?.data;
  return data && !Array.isArray(data) && data.app_id ? String(data.app_id) : null;
}

export function sameCallback(left: string, right: string) {
  const path = (url: URL) => url.pathname.replace(/\/$/, "") || "/";
  try { const [a, b] = [new URL(left), new URL(right)]; return a.origin === b.origin && path(a) === path(b); } catch { return left === right; }
}

export async function readAppCallbackUrl(env: MetaWaEnv, appId: string, token: string) {
  try {
    const listed = await metaRequest(env, `${appId}/subscriptions`, "GET", undefined, token);
    return (Array.isArray(listed.data) ? listed.data : []).find((row) => row.object === "whatsapp_business_account")?.callback_url?.trim() || "";
  } catch { return null; }
}
