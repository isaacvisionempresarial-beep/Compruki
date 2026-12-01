"use server";

import { revalidatePath } from "next/cache";
import { openConversationByPhone } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function openInboxByPhoneAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const conversation = await openConversationByPhone(
      access.tenantId,
      String(formData.get("phone") || ""),
      String(formData.get("contactName") || ""),
    );
    revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversation.id);
    return { error: null, ok: "Conversación lista.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo abrir.",
      ok: null,
      ...data,
    };
  }
}
