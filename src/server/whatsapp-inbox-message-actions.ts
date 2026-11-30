"use server";

import { revalidatePath } from "next/cache";
import { advancePipelineOnOperatorOutbound } from "@/server/followups";
import {
  assignConversation,
  getInboxConversation,
  listInboxMessages,
  markConversationRead,
  sendInboxTemplate,
  sendInboxText,
  signalWhatsAppReadReceipt,
} from "@/server/whatsapp-inbox";
import {
  contextForActivePhone,
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function signalInboxTypingAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  if (!conversationId) return emptyInboxAction("Falta la conversación.");
  await signalWhatsAppReadReceipt(access.tenantId, conversationId, { typing: true });
  return {
    error: null,
    ok: null,
    draft: null,
    conversations: [],
    activeId: null,
    messages: [],
    activeOrders: [],
    activeOrderExtra: 0,
    activeFollowup: null,
    activeFollowups: [],
    crmById: {},
  };
}

export async function draftInboxReplyAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  if (!conversationId) return emptyInboxAction("Falta la conversación.");
  try {
    const { evaluateAgentPolicy } = await import("@/server/agent-policy");
    const { recordAgentRun } = await import("@/server/agent-runs");
    const policy = await evaluateAgentPolicy("AG-07");
    if (!policy.ok) {
      await recordAgentRun({
        agentId: "AG-07",
        status: "cancelled",
        summary: `Inbox borrador · ${policy.reason}`,
        createdBy: access.user.id,
        actorName: access.actorName,
      });
      const data = await pack(access.tenantId, conversationId);
      return { ...data, error: policy.reason, ok: null, draft: null };
    }

    const conversation = await getInboxConversation(access.tenantId, conversationId);
    if (!conversation) return emptyInboxAction("Conversación no encontrada.");
    const [messages, phoneOrders] = await Promise.all([
      listInboxMessages(access.tenantId, conversationId, 40),
      contextForActivePhone(conversation.phone, []),
    ]);
    const { generateInboxReplyDraft } = await import("@/server/agent-inbox-draft");
    const draft = await generateInboxReplyDraft({
      contactName: conversation.contactName,
      messages,
      orders: phoneOrders.shown,
      botQueue: conversation.botQueue,
    });
    await recordAgentRun({
      agentId: "AG-07",
      status: "succeeded",
      costEstimateCop: draft.costEstimateCop,
      summary: [
        `Inbox borrador (${draft.via})`,
        conversation.phone.slice(-4),
        draft.text.slice(0, 100),
        "no se envió",
      ].join(" · "),
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    const data = await pack(access.tenantId, conversationId);
    return {
      ...data,
      error: null,
      ok:
        draft.via === "openai"
          ? "Borrador AG-07 listo (revisa antes de enviar)."
          : "Borrador AG-07 (plantilla). Revisa antes de enviar.",
      draft: draft.text,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo armar el borrador.",
      ok: null,
      draft: null,
    };
  }
}

export async function sendInboxMessageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");

  const conversationId = String(formData.get("conversationId") || "");
  // Si hay hidden + botón submit, get() puede devolver el primero; preferimos el último.
  const modeParts = formData.getAll("mode").map((part) => String(part));
  const mode = modeParts[modeParts.length - 1] || "text";
  try {
    if (mode === "template") {
      await sendInboxTemplate({
        tenantId: access.tenantId,
        conversationId,
        templateName: String(formData.get("templateName") || ""),
        language: String(formData.get("language") || "es"),
        values: String(formData.get("templateValues") || "")
          .split("|")
          .map((part) => part.trim())
          .filter(Boolean),
        actorName: access.actorName,
      });
    } else {
      await sendInboxText({
        tenantId: access.tenantId,
        conversationId,
        body: String(formData.get("body") || ""),
        actorName: access.actorName,
      });
    }
    // Si nadie lo tenía, al responder queda en tu bandeja.
    const conversation = await getInboxConversation(access.tenantId, conversationId);
    if (conversation && !conversation.assignedTo && access.user.id) {
      await assignConversation(access.tenantId, conversationId, access.user.id).catch(() => undefined);
    }
    if (conversation?.phone) {
      await advancePipelineOnOperatorOutbound({
        tenantId: access.tenantId,
        phone: conversation.phone,
      }).catch(() => undefined);
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return { error: null, ok: "Mensaje enviado.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo enviar.",
      ok: null,
      ...data,
    };
  }
}
