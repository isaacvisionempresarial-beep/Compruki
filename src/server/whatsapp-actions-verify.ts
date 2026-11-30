import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
  upsertWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import {
  ensureWhatsAppInbound,
  listWhatsAppTemplates,
  MetaApiError,
  verifyMetaPhone,
} from "@/server/whatsapp/meta-client";
import { siteUrl } from "@/lib/site-url";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export async function verifyWhatsAppConnectionAction(
  _state: WhatsAppActionState,
  _formData: FormData,
): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess();
  if (!access) return { ...emptyWhatsAppActionState(), error: "Tu sesión no permite verificar WhatsApp." };
  if (!hasPermission(access, "whatsapp_manage")) {
    return { ...emptyWhatsAppActionState(), error: "Tu rol no permite verificar WhatsApp." };
  }

  if (!metaWaConfigured()) {
    const connection = await readWhatsAppConnection(access.tenantId);
    return {
      ...emptyWhatsAppActionState(),
      error: "Faltan META_WA_* en Railway (token, phone number id, verify token, app secret).",
      connection,
    };
  }

  try {
    const env = requireMetaWaEnv();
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
      // Número OK: no bloquear Verificar; Meta UI puede ya entregar webhooks.
      inboundWarn =
        error instanceof MetaApiError
          ? error.message
          : error instanceof Error
            ? error.message
            : "Webhook no confirmado por API.";
      inboundNote =
        "Webhook no confirmado por API; deja «Suscribir webhooks» ON en Meta y prueba un mensaje entrante.";
    }
    await upsertWhatsAppConnection(access.tenantId, {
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
      readWhatsAppConnection(access.tenantId),
      listRecentWhatsAppMessages(access.tenantId, 25),
    ]);
    return {
      error: null,
      ok: `Verificado: ${verified.displayPhoneNumber || verified.phoneNumberId}${verified.verifiedName ? ` · ${verified.verifiedName}` : ""}`,
      connection,
      templates,
      recent,
    };
  } catch (error) {
    const message =
      error instanceof MetaApiError
        ? error.message
        : error instanceof Error
          ? error.message
          : "No se pudo verificar con Meta.";
    await upsertWhatsAppConnection(access.tenantId, {
      status: "error",
      touchChecked: true,
      lastError: message,
      detail: "Falló la verificación con Graph API.",
    }).catch(() => undefined);
    const connection = await readWhatsAppConnection(access.tenantId);
    return { ...emptyWhatsAppActionState(), error: message, connection };
  }
}