import type { MetaWaEnv } from "@/server/whatsapp/env";
import { ensureWhatsAppInbound, MetaApiError } from "@/server/whatsapp/meta-client";
import { siteUrl } from "@/lib/site-url";

export async function ensureVerifiedWhatsAppInbound(env: MetaWaEnv) {
  let inboundNote = "";
  let inboundWarn = "";
  try {
    inboundNote = await ensureWhatsAppInbound(env, siteUrl("/api/whatsapp/webhook"));
  } catch (error) {
    inboundWarn =
      error instanceof MetaApiError
        ? error.message
        : error instanceof Error
          ? error.message
          : "Webhook no confirmado por API.";
    inboundNote =
      "Webhook no confirmado por API; deja «Suscribir webhooks» ON en Meta y prueba un mensaje entrante.";
  }
  return { inboundNote, inboundWarn };
}
