"use server";

import { advancePipelineOnOperatorOutbound } from "@/server/followups";
import {
  assignConversation,
  getInboxConversation,
  sendInboxTemplate,
  sendInboxText,
} from "@/server/whatsapp-inbox";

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
  const modeParts = formData.getAll("mode").map((part) => String(part));
  const mode = modeParts[modeParts.length - 1] || "text";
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
