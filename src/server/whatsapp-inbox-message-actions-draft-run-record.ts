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
import { recordInboxDraftRun } from "@/server/whatsapp-inbox-message-actions-draft-run-record-agent";

type Access = {
  tenantId: string;
  user: { id: string };
  actorName: string;
};

export async function draftInboxReplyAfterPolicy(
  access: Access,
  conversationId: string,
): Promise<InboxActionState> {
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
  await recordInboxDraftRun(access, conversation.phone, draft);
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
