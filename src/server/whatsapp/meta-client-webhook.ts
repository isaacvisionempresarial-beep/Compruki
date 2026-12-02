import type { MetaWaEnv } from "@/server/whatsapp/env";
import { subscribeWabaApps } from "@/server/whatsapp/meta-client-webhook-waba";
import { ensureWhatsAppAppSubscription } from "@/server/whatsapp/meta-client-webhook-subscribe";
import { applyNumberCallbackOverride } from "@/server/whatsapp/meta-client-webhook-override";
import { whatsAppInboundSummary } from "@/server/whatsapp/meta-client-webhook-summary";

/** Hace que Meta entregue eventos de este número a Compruki (subscribed_apps + callback; sin eso Actividad no recibe webhooks).
 * No pisa un callback de app de otro host (p. ej. ConexionIA): solo el override del número. */
export async function ensureWhatsAppInbound(env: MetaWaEnv, callbackUrl: string): Promise<string> {
  const notes: string[] = [], wabaSubscribed = await subscribeWabaApps(env);
  const appReady = await ensureWhatsAppAppSubscription(env, callbackUrl, notes);
  return whatsAppInboundSummary(await applyNumberCallbackOverride(env, callbackUrl, appReady, notes), wabaSubscribed, notes);
}
