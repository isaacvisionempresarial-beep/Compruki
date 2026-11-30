import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  insertWhatsAppMessage,
  listRecentWhatsAppMessages,
  normalizeWaPhone,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import {
  MetaApiError,
  sendWhatsAppTemplate,
  sendWhatsAppText,
} from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export async function sendWhatsAppTestAction(
  _state: WhatsAppActionState,
  formData: FormData,
): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess();
  if (!access) return { ...emptyWhatsAppActionState(), error: "Tu sesión no permite enviar WhatsApp." };
  if (!hasPermission(access, "whatsapp_manage")) {
    return { ...emptyWhatsAppActionState(), error: "Tu rol no permite enviar WhatsApp." };
  }

  if (!metaWaConfigured()) {
    return {
      ...emptyWhatsAppActionState(),
      error: "Faltan META_WA_* en Railway.",
      connection: await readWhatsAppConnection(access.tenantId),
    };
  }

  const phone = normalizeWaPhone(String(formData.get("phone") || ""));
  const mode = String(formData.get("mode") || "text");
  const body = String(formData.get("body") || "").trim();
  const templateName = String(formData.get("templateName") || "").trim();
  const language = String(formData.get("language") || "es").trim() || "es";
  const templateValues = String(formData.get("templateValues") || "")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

  if (!phone) {
    return {
      ...emptyWhatsAppActionState(),
      error: "Celular inválido. Usa dígitos con indicativo (ej. 57300…).",
      connection: await readWhatsAppConnection(access.tenantId),
    };
  }

  try {
    const env = requireMetaWaEnv();
    let messageId: string;
    let storedBody: string;
    let messageType: string;

    if (mode === "template") {
      if (!templateName) {
        return {
          ...emptyWhatsAppActionState(),
          error: "Indica el nombre de la plantilla aprobada en Meta.",
          connection: await readWhatsAppConnection(access.tenantId),
        };
      }
      messageId = await sendWhatsAppTemplate(env, {
        toPhoneDigits: phone,
        templateName,
        language,
        bodyValues: templateValues,
      });
      storedBody = `Plantilla ${templateName} (${language})${templateValues.length ? `: ${templateValues.join(", ")}` : ""}`;
      messageType = "template";
    } else {
      if (!body || body.length > 4096) {
        return {
          ...emptyWhatsAppActionState(),
          error: "Escribe un texto de prueba (1–4096 caracteres). Solo funciona dentro de la ventana 24 h.",
          connection: await readWhatsAppConnection(access.tenantId),
        };
      }
      messageId = await sendWhatsAppText(env, phone, body);
      storedBody = body;
      messageType = "text";
    }

    await insertWhatsAppMessage(access.tenantId, {
      waMessageId: messageId,
      direction: "outbound",
      phone,
      body: storedBody,
      messageType,
      deliveryStatus: "sent",
      createdBy: access.actorName,
    });

    const [connection, recent] = await Promise.all([
      readWhatsAppConnection(access.tenantId),
      listRecentWhatsAppMessages(access.tenantId, 25),
    ]);

    return {
      error: null,
      ok: `Enviado a ${phone} · id ${messageId.slice(0, 18)}…`,
      connection,
      templates: [],
      recent,
    };
  } catch (error) {
    const message =
      error instanceof MetaApiError
        ? error.message
        : error instanceof Error
          ? error.message
          : "No se pudo enviar el mensaje.";
    return {
      ...emptyWhatsAppActionState(),
      error: message,
      connection: await readWhatsAppConnection(access.tenantId),
      recent: await listRecentWhatsAppMessages(access.tenantId, 25),
    };
  }
}