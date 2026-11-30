import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { syncOpenFollowupsFromConversation } from "@/server/followups";
import {
  insertWhatsAppMessage,
  normalizeWaPhone,
  resolveBusinessPhoneLabel,
  upsertWhatsAppConversation,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv, metaWaConfigured } from "@/server/whatsapp/env";
import {
  markWhatsAppInboundRead,
  sendWhatsAppTemplate,
  sendWhatsAppText,
  MetaApiError,
} from "@/server/whatsapp/meta-client";
import {
  CUSTOMER_WINDOW_MS,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";
import { getInboxConversation, listInboxMessages } from "@/server/whatsapp-inbox-read";

/** Texto libre solo tras un entrante del contacto en las últimas 24 h. */
export async function assertCustomerServiceWindow(tenantId: string, conversationId: string) {
  const messages = await listInboxMessages(tenantId, conversationId, 80);
  const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
  if (!lastInbound) {
    const phoneLabel = await resolveBusinessPhoneLabel(tenantId);
    const helloHint = phoneLabel
      ? `o pídele un «hola» al ${phoneLabel}`
      : "o pídele un «hola» a tu WhatsApp Business";
    throw new Error(
      `Este contacto aún no te escribió al WhatsApp de la tienda. Meta bloquea el texto libre: usa una plantilla aprobada (abajo) ${helloHint}.`,
    );
  }
  const age = Date.now() - new Date(lastInbound.createdAt).getTime();
  if (Number.isFinite(age) && age > CUSTOMER_WINDOW_MS) {
    throw new Error(
      "Pasaron más de 24 h desde su último mensaje. Usa una plantilla Meta para volver a contactarla.",
    );
  }
}

export async function markConversationRead(tenantId: string, conversationId: string) {
  const supabase = createAdminSupabase();
  await supabase
    .from("whatsapp_conversations")
    .update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);

  await signalWhatsAppReadReceipt(tenantId, conversationId, { typing: false });
}

/** Leído (+ opcional «escribiendo…») hacia Meta con el último wamid entrante. */
export async function signalWhatsAppReadReceipt(
  tenantId: string,
  conversationId: string,
  opts?: { typing?: boolean },
) {
  if (!metaWaConfigured()) return;
  try {
    const messages = await listInboxMessages(tenantId, conversationId, 40);
    const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
    const waId = lastInbound?.waMessageId?.trim() || "";
    if (!waId || waId.startsWith("local:") || !waId.startsWith("wamid")) return;
    await markWhatsAppInboundRead(requireMetaWaEnv(), waId, { typing: Boolean(opts?.typing) });
  } catch {
    // No bloquea el Inbox si Meta falla.
  }
}

export async function markAllInboxRead(tenantId: string): Promise<number> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId)
    .gt("unread_count", 0)
    .select("id");
  if (error) throw new Error(error.message);
  return data?.length ?? 0;
}

export async function updateConversationPipeline(
  tenantId: string,
  conversationId: string,
  stage: FollowupStageId,
  status?: "open" | "pending" | "closed",
): Promise<{ syncWarning: string | null }> {
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousStage = existing.pipelineStage;
  const stageChanged = previousStage !== stage;
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      pipeline_stage: stage,
      ...(status ? { status } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  // Status-only: no reescribe etapas CRM. Si cambió etapa: solo las que espejaban la anterior.
  let syncWarning: string | null = null;
  if (stageChanged && data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      stage,
      previousStage,
      stageScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar la etapa al CRM.";
    }
  }
  return { syncWarning };
}

export async function updateConversationContactName(
  tenantId: string,
  conversationId: string,
  contactName: string,
) {
  const supabase = createAdminSupabase();
  const name = contactName.trim().slice(0, 80);
  const { error } = await supabase
    .from("whatsapp_conversations")
    .update({
      contact_name: name,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);
  if (error) throw new Error(error.message);
}

export async function assignConversation(
  tenantId: string,
  conversationId: string,
  assignedTo: string,
): Promise<{ syncWarning: string | null }> {
  const supabase = createAdminSupabase();
  const value = assignedTo.trim();
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousAssignedTo = existing.assignedTo;
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      assigned_to: value,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  let syncWarning: string | null = null;
  if (data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      assignedTo: value,
      previousAssignedTo,
      assignScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar el responsable al CRM.";
    }
  }
  return { syncWarning };
}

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

export async function openConversationByPhone(
  tenantId: string,
  phoneRaw: string,
  contactName = "",
): Promise<InboxConversation> {
  const phone = normalizeWaPhone(phoneRaw);
  if (!phone) throw new Error("Celular inválido.");
  const id = await upsertWhatsAppConversation(tenantId, {
    phone,
    contactName,
    preview: "",
    direction: "outbound",
    bumpUnread: false,
  });
  if (!id) throw new Error("Falta la migración 021_whatsapp_inbox_crm.sql.");
  const conversation = await getInboxConversation(tenantId, id);
  if (!conversation) throw new Error("No se pudo abrir la conversación.");
  return conversation;
}
