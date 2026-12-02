import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import { sendWhatsAppText, MetaApiError } from "@/server/whatsapp/meta-client";

export function validateInboxTextBody(raw: string): string {
  if (!metaWaConfigured()) throw new Error("Faltan META_WA_* en Railway.");
  const body = raw.trim();
  if (!body || body.length > 4096) throw new Error("Escribe un mensaje de 1 a 4096 caracteres.");
  return body;
}

export async function deliverWhatsAppText(phone: string, body: string): Promise<string> {
  const env = requireMetaWaEnv();
  try { return await sendWhatsAppText(env, phone, body); } catch (error) {
    throw error instanceof MetaApiError ? error : new Error(error instanceof Error ? error.message : "No se pudo enviar.");
  }
}
