"use server";

import { revalidatePath } from "next/cache";
import { updateConversationContactName } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export { markAllInboxReadAction } from "@/server/whatsapp-inbox-conversation-actions-contact-mark";

export async function renameInboxContactAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  try {
    await updateConversationContactName(
      access.tenantId,
      conversationId,
      String(formData.get("contactName") || ""),
    );
    revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversationId);
    return { error: null, ok: "Nombre del contacto guardado.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar el nombre.",
      ok: null,
      ...data,
    };
  }
}
