import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { resolveWhatsAppBusinessAccountId } from "@/server/whatsapp/meta-client-messaging";
import { ensureWhatsAppAppSubscription } from "@/server/whatsapp/meta-client-webhook-subscribe";

/**
 * Hace que Meta entregue eventos de este número a Compruki.
 * El botón "Verificar" solo leía el número; sin subscribed_apps y sin
 * callback, Graph API envía pero Actividad no recibe webhooks.
 * No pisa un callback de app que apunte a otro host (p. ej. ConexionIA):
 * en ese caso solo registra el override de este phone number id.
 */
export async function ensureWhatsAppInbound(env: MetaWaEnv, callbackUrl: string): Promise<string> {
  const notes: string[] = [];
  let callbackReady = false;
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

  if (await ensureWhatsAppAppSubscription(env, callbackUrl, notes)) {
    callbackReady = true;
  }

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

  if (callbackReady) {
    const parts = ["Webhook de Compruki activo"];
    if (wabaSubscribed) parts.push("app suscrita a la cuenta");
    return `${parts.join("; ")}${notes.length ? `. ${notes.join(". ")}` : ""}.`;
  }

  return (
    "Callback no confirmado por API. Deja «Suscribir webhooks» ON en Meta y prueba un mensaje entrante." +
    (notes.length ? ` ${notes.join(". ")}.` : "")
  );
}