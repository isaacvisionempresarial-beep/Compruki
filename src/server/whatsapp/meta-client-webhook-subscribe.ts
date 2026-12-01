import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { appAccessToken, readAppCallbackUrl, resolveMetaAppId, sameCallback } from "@/server/whatsapp/meta-client-webhook-helpers";

export async function ensureWhatsAppAppSubscription(env: MetaWaEnv, callbackUrl: string, notes: string[]): Promise<boolean> {
  const skip = (note: string) => (notes.push(note), false);
  const appId = await resolveMetaAppId(env);
  if (!appId) return skip("Sin META_WA_APP_ID no registro el callback de la app");
  const token = appAccessToken(appId, env.appSecret);
  const currentUrl = await readAppCallbackUrl(env, appId, token);
  if (currentUrl === null) return skip("No pude leer el callback de la app; no lo reemplazo");
  if (currentUrl && !sameCallback(currentUrl, callbackUrl)) return skip("La app ya tiene otro callback; no lo reemplazo");
  const body = new URLSearchParams({
    object: "whatsapp_business_account", callback_url: callbackUrl,
    verify_token: env.verifyToken, fields: "messages,message_template_status_update",
  });
  await metaRequest(env, `${appId}/subscriptions`, "POST", body, token);
  return true;
}
