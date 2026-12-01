"use server";

import { revalidatePath } from "next/cache";
import { getInboxConversation } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";
import { followupCreatedOkMessage } from "@/server/whatsapp-inbox-crm-actions-create-ok";
import { createFollowupFromConversation } from "@/server/whatsapp-inbox-crm-actions-create-payload";

export async function createFollowupFromInboxAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const conversation = await getInboxConversation(access.tenantId, conversationId);
  if (!conversation) {
    const data = await pack(access.tenantId, null);
    return { error: "Conversación no encontrada.", ok: null, ...data };
  }
  const { result, duePreset } = await createFollowupFromConversation({
    conversation,
    formData,
    actorName: access.actorName,
    actorUserId: access.user.id,
  });
  const data = await pack(access.tenantId, conversationId);
  if (result.error) return { error: result.error, ok: null, ...data };
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  if (result.syncWarning) return { error: null, ok: result.syncWarning, ...data };
  return { error: null, ok: followupCreatedOkMessage(duePreset), ...data };
}
