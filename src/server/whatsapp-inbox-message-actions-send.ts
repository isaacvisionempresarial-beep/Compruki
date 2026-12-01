"use server";

import { revalidatePath } from "next/cache";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";
import { deliverInboxOutbound } from "@/server/whatsapp-inbox-message-actions-send-body";

export async function sendInboxMessageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");

  const conversationId = String(formData.get("conversationId") || "");
  try {
    await deliverInboxOutbound(access, conversationId, formData);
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
