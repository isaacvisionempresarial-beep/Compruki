import type { MetaWaEnv } from "@/server/whatsapp/env";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { resolveWhatsAppBusinessAccountId } from "@/server/whatsapp/meta-client-messaging";

/** Suscribe la app a la cuenta de WhatsApp Business; false si Meta no lo permite. */
export async function subscribeWabaApps(env: MetaWaEnv): Promise<boolean> {
  const wabaId = (await resolveWhatsAppBusinessAccountId(env)) || env.businessAccountId;
  if (!wabaId) return false;
  try { await metaRequest(env, `${wabaId}/subscribed_apps`, "POST"); return true; } catch { /* Meta UI «Suscribir webhooks» + override del número suelen bastar. */ return false; }
}
