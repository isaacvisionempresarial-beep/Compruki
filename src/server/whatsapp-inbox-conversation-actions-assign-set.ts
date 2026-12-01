"use server";

import { revalidatePath } from "next/cache";
import { assignConversation } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function assignInboxConversationAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  try {
    const assigned = await assignConversation(
      access.tenantId,
      conversationId,
      String(formData.get("assignedTo") || ""),
    );
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return {
      error: null,
      ok:
        assigned.syncWarning ||
        "Responsable actualizado. En CRM solo se mueven seguimientos libres o del dueño anterior.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo asignar.",
      ok: null,
      ...data,
    };
  }
}
