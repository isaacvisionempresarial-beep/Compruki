import {
  insertWhatsAppMessage,
  normalizeWaPhone,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import { sendWhatsAppTemplate } from "@/server/whatsapp/meta-client";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";

export async function sendInboxTemplate(input: {
  tenantId: string;
  conversationId: string;
  templateName: string;
  language: string;
  values: string[];
  actorName: string;
}) {
  if (!metaWaConfigured()) throw new Error("Faltan META_WA_* en Railway.");
  const conversation = await getInboxConversation(input.tenantId, input.conversationId);
  if (!conversation) throw new Error("Conversación no encontrada.");
  const phone = normalizeWaPhone(conversation.phone);
  if (!phone) throw new Error("Teléfono de la conversación inválido.");
  if (!input.templateName.trim()) throw new Error("Indica el nombre de la plantilla.");

  const env = requireMetaWaEnv();
  const messageId = await sendWhatsAppTemplate(env, {
    toPhoneDigits: phone,
    templateName: input.templateName.trim(),
    language: input.language.trim() || "es",
    bodyValues: input.values,
  });
  const stored = `Plantilla ${input.templateName.trim()} (${input.language})${
    input.values.length ? `: ${input.values.join(", ")}` : ""
  }`;
  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: messageId,
    direction: "outbound",
    phone,
    contactName: conversation.contactName,
    body: stored,
    messageType: "template",
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
  return messageId;
}
