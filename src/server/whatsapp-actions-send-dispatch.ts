import {
  insertWhatsAppMessage,
  listRecentWhatsAppMessages,
  normalizeWaPhone,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
import {
  MetaApiError,
  sendWhatsAppTemplate,
  sendWhatsAppText,
} from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export async function dispatchWhatsAppTestSend(
  tenantId: string,
  actorName: string,
  phone: string,
  mode: string,
  body: string,
  templateName: string,
  language: string,
  templateValues: string[],
): Promise<WhatsAppActionState> {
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
          connection: await readWhatsAppConnection(tenantId),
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
          connection: await readWhatsAppConnection(tenantId),
        };
      }
      messageId = await sendWhatsAppText(env, phone, body);
      storedBody = body;
      messageType = "text";
    }

    await insertWhatsAppMessage(tenantId, {
      waMessageId: messageId,
      direction: "outbound",
      phone,
      body: storedBody,
      messageType,
      deliveryStatus: "sent",
      createdBy: actorName,
    });

    const [connection, recent] = await Promise.all([
      readWhatsAppConnection(tenantId),
      listRecentWhatsAppMessages(tenantId, 25),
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
      connection: await readWhatsAppConnection(tenantId),
      recent: await listRecentWhatsAppMessages(tenantId, 25),
    };
  }
}