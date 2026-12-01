import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
  upsertWhatsAppConnection,
} from "@/server/whatsapp/connection";
import type { MetaWaEnv } from "@/server/whatsapp/env";
import {
  ensureWhatsAppInbound,
  listWhatsAppTemplates,
  MetaApiError,
  verifyMetaPhone,
} from "@/server/whatsapp/meta-client";
import { siteUrl } from "@/lib/site-url";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";

export async function runWhatsAppVerifyGraph(
  tenantId: string,
  env: MetaWaEnv,
): Promise<WhatsAppActionState> {
  const verified = await verifyMetaPhone(env);
  const phonePatch = {
    status: "verificada" as const,
    phoneNumberId: verified.phoneNumberId,
    businessAccountId: env.businessAccountId,
    displayPhoneNumber: verified.displayPhoneNumber,
    verifiedName: verified.verifiedName,
    qualityRating: verified.qualityRating,
    touchChecked: true,
  };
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
  await upsertWhatsAppConnection(tenantId, {
    ...phonePatch,
    lastError: inboundWarn,
    detail: `Número verificado con Graph API. ${inboundNote}`,
  });

  let templates: WhatsAppActionState["templates"] = [];
  try {
    templates = await listWhatsAppTemplates(env);
  } catch {
    templates = [];
  }

  const [connection, recent] = await Promise.all([
    readWhatsAppConnection(tenantId),
    listRecentWhatsAppMessages(tenantId, 25),
  ]);
  return {
    error: null,
    ok: `Verificado: ${verified.displayPhoneNumber || verified.phoneNumberId}${verified.verifiedName ? ` · ${verified.verifiedName}` : ""}`,
    connection,
    templates,
    recent,
  };
}

export async function failWhatsAppVerifyGraph(
  tenantId: string,
  message: string,
): Promise<WhatsAppActionState> {
  await upsertWhatsAppConnection(tenantId, {
    status: "error",
    touchChecked: true,
    lastError: message,
    detail: "Falló la verificación con Graph API.",
  }).catch(() => undefined);
  const connection = await readWhatsAppConnection(tenantId);
  return { error: message, ok: null, connection, templates: [], recent: [] };
}