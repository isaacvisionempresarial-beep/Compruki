import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { resolveWhatsAppBusinessAccountId } from "@/server/whatsapp/meta-client-messaging";
import { ensureWhatsAppAppSubscription } from "@/server/whatsapp/meta-client-webhook-subscribe";
import { whatsAppInboundSummary } from "@/server/whatsapp/meta-client-webhook-summary";

/**
 * Hace que Meta entregue eventos de este número a Compruki.
 * El botón "Verificar" solo leía el número; sin subscribed_apps y sin
 * callback, Graph API envía pero Actividad no recibe webhooks.
 * No pisa un callback de app que apunte a otro host (p. ej. ConexionIA):
 * en ese caso solo registra el override de este phone number id.
 */
export async function ensureWhatsAppInbound(env: MetaWaEnv, callbackUrl: string): Promise<string> {
  const notes: string[] = [];
  let wabaSubscribed = false;

  const wabaId = (await resolveWhatsAppBusinessAccountId(env)) || env.businessAccountId;
  if (wabaId) {
    try {
      await metaRequest(env, `${wabaId}/subscribed_apps`, "POST");
      wabaSubscribed = true;
    } catch {
      // Meta UI «Suscribir webhooks» + override del número suelen bastar.
    }
  }

  let callbackReady = await ensureWhatsAppAppSubscription(env, callbackUrl, notes);

  try {
    await metaRequest(env, env.phoneNumberId, "POST", {
      webhook_configuration: {
        override_callback_uri: callbackUrl,
        verify_token: env.verifyToken,
      },
    });
    callbackReady = true;
  } catch (error) {
    if (!callbackReady) throw error;
    notes.push("Override del número no quedó; el callback de la app sigue activo");
  }

  return whatsAppInboundSummary(callbackReady, wabaSubscribed, notes);
}
