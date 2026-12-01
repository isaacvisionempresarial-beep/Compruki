import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import {
  appAccessToken,
  resolveMetaAppId,
  sameCallback,
} from "@/server/whatsapp/meta-client-webhook-helpers";

export async function ensureWhatsAppAppSubscription(
  env: MetaWaEnv,
  callbackUrl: string,
  notes: string[],
): Promise<boolean> {
  const appId = await resolveMetaAppId(env);
  if (!appId) {
    notes.push("Sin META_WA_APP_ID no registro el callback de la app");
    return false;
  }

  const token = appAccessToken(appId, env.appSecret);
  let currentUrl: string | null = null;
  try {
    const listed = await metaRequest(env, `${appId}/subscriptions`, "GET", undefined, token);
    const rows = Array.isArray(listed.data) ? listed.data : [];
    currentUrl =
      rows.find((row) => row.object === "whatsapp_business_account")?.callback_url?.trim() || "";
  } catch {
    currentUrl = null;
  }

  if (currentUrl === null) {
    notes.push("No pude leer el callback de la app; no lo reemplazo");
    return false;
  }
  if (currentUrl && !sameCallback(currentUrl, callbackUrl)) {
    notes.push("La app ya tiene otro callback; no lo reemplazo");
    return false;
  }

  await metaRequest(
    env,
    `${appId}/subscriptions`,
    "POST",
    new URLSearchParams({
      object: "whatsapp_business_account",
      callback_url: callbackUrl,
      verify_token: env.verifyToken,
      fields: "messages,message_template_status_update",
    }),
    token,
  );
  return true;
}