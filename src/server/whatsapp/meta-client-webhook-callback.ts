import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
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
