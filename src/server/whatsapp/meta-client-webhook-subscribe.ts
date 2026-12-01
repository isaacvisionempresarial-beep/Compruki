import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import {
  appAccessToken,
  readAppCallbackUrl,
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
  const currentUrl = await readAppCallbackUrl(env, appId, token);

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