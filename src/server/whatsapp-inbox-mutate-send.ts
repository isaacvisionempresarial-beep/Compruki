import {
  insertWhatsAppMessage,
  normalizeWaPhone,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import {
  sendWhatsAppTemplate,
  sendWhatsAppText,
  MetaApiError,
} from "@/server/whatsapp/meta-client";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";
import {
  assertCustomerServiceWindow,
  markConversationRead,
} from "@/server/whatsapp-inbox-mutate-read";

export async function sendInboxText(input: {
  tenantId: string;
  conversationId: string;
  body: string;
  actorName: string;
}) {
  if (!metaWaConfigured()) throw new Error("Faltan META_WA_* en Railway.");
  const body = input.body.trim();
  if (!body || body.length > 4096) throw new Error("Escribe un mensaje de 1 a 4096 caracteres.");

  const conversation = await getInboxConversation(input.tenantId, input.conversationId);
  if (!conversation) throw new Error("Conversación no encontrada.");
  const phone = normalizeWaPhone(conversation.phone);
  if (!phone) throw new Error("Teléfono de la conversación inválido.");
  await assertCustomerServiceWindow(input.tenantId, input.conversationId);

  const env = requireMetaWaEnv();
  let messageId: string;
  try {
    messageId = await sendWhatsAppText(env, phone, body);
  } catch (error) {
    if (error instanceof MetaApiError) throw error;
    throw new Error(error instanceof Error ? error.message : "No se pudo enviar.");
  }

  if (input.actorName.trim() && input.actorName.trim() !== "Bot Compruki") {
    const { markHumanTookOverWhatsApp } = await import("@/server/whatsapp-bot");
    await markHumanTookOverWhatsApp(input.tenantId, input.conversationId).catch(() => undefined);
  }

  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: messageId,
    direction: "outbound",
    phone,
    contactName: conversation.contactName,
    body,
    messageType: "text",
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
  await markConversationRead(input.tenantId, input.conversationId);
  return messageId;
}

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