"use server";

import { signalWhatsAppReadReceipt } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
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
