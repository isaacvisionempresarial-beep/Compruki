import {
  insertWhatsAppMessage,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
import {
  sendWhatsAppTemplate,
  sendWhatsAppText,
} from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export async function sendTestOutbound(input: {
  tenantId: string;
  actorName: string;
  phone: string;
  mode: string;
  body: string;
  templateName: string;
  language: string;
  templateValues: string[];
}): Promise<{ error: WhatsAppActionState } | { messageId: string; storedBody: string; messageType: string }> {
  const env = requireMetaWaEnv();

  if (input.mode === "template") {
    if (!input.templateName) {
      return {
        error: {
          ...emptyWhatsAppActionState(),
          error: "Indica el nombre de la plantilla aprobada en Meta.",
          connection: await readWhatsAppConnection(input.tenantId),
        },
      };
    }
    const messageId = await sendWhatsAppTemplate(env, {
      toPhoneDigits: input.phone,
      templateName: input.templateName,
      language: input.language,
      bodyValues: input.templateValues,
    });
    return {
      messageId,
      storedBody: `Plantilla ${input.templateName} (${input.language})${input.templateValues.length ? `: ${input.templateValues.join(", ")}` : ""}`,
      messageType: "template",
    };
  }

  if (!input.body || input.body.length > 4096) {
    return {
      error: {
        ...emptyWhatsAppActionState(),
        error: "Escribe un texto de prueba (1–4096 caracteres). Solo funciona dentro de la ventana 24 h.",
        connection: await readWhatsAppConnection(input.tenantId),
      },
    };
  }
  const messageId = await sendWhatsAppText(env, input.phone, input.body);
  return { messageId, storedBody: input.body, messageType: "text" };
}

export async function persistTestOutbound(input: {
  tenantId: string;
  actorName: string;
  phone: string;
  messageId: string;
  storedBody: string;
  messageType: string;
}) {
  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: input.messageId,
    direction: "outbound",
    phone: input.phone,
    body: input.storedBody,
    messageType: input.messageType,
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
}
