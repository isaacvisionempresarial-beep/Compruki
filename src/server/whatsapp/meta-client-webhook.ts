import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { subscribeWabaApps } from "@/server/whatsapp/meta-client-webhook-waba";
import { ensureWhatsAppAppSubscription } from "@/server/whatsapp/meta-client-webhook-subscribe";
import { whatsAppInboundSummary } from "@/server/whatsapp/meta-client-webhook-summary";

/** Hace que Meta entregue eventos de este número a Compruki (subscribed_apps + callback; sin eso Actividad no recibe webhooks).
 * No pisa un callback de app de otro host (p. ej. ConexionIA): solo el override del número. */
export async function ensureWhatsAppInbound(env: MetaWaEnv, callbackUrl: string): Promise<string> {
  const notes: string[] = [], wabaSubscribed = await subscribeWabaApps(env);
  let callbackReady = await ensureWhatsAppAppSubscription(env, callbackUrl, notes);
  try {
    await metaRequest(env, env.phoneNumberId, "POST", { webhook_configuration: { override_callback_uri: callbackUrl, verify_token: env.verifyToken } });
    callbackReady = true;
  } catch (error) {
    if (!callbackReady) throw error;
    notes.push("Override del número no quedó; el callback de la app sigue activo");
  }
  return whatsAppInboundSummary(callbackReady, wabaSubscribed, notes);
}
