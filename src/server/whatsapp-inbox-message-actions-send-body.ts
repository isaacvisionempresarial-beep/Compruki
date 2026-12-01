"use server";

import { advancePipelineOnOperatorOutbound } from "@/server/followups";
import { assignConversation, getInboxConversation } from "@/server/whatsapp-inbox";
import { sendInboxOutboundByMode } from "@/server/whatsapp-inbox-message-actions-send-body-mode";

type Access = {
  tenantId: string;
  user: { id: string };
  actorName: string;
};

export async function deliverInboxOutbound(
  access: Access,
  conversationId: string,
  formData: FormData,
) {
  await sendInboxOutboundByMode(access, conversationId, formData);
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
}
