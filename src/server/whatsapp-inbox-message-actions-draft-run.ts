"use server";

import {
  getInboxConversation,
  listInboxMessages,
} from "@/server/whatsapp-inbox";
import {
  contextForActivePhone,
  emptyInboxAction,
  pack,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

type Access = {
  tenantId: string;
  user: { id: string };
  actorName: string;
};

export async function runDraftInboxReply(
  access: Access,
  conversationId: string,
): Promise<InboxActionState> {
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
}
