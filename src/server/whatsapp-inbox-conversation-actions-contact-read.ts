"use server";

import { revalidatePath } from "next/cache";
import {
  markAllInboxRead,
  updateConversationContactName,
} from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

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

export async function markAllInboxReadAction(
  _state: InboxActionState,
  _formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const cleared = await markAllInboxRead(access.tenantId);
    revalidatePath("/panel/inbox");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, null);
    return {
      error: null,
      ok: cleared > 0 ? `${cleared} chat(s) marcados como leídos.` : "No había no leídos.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo marcar leídos.",
      ok: null,
      ...data,
    };
  }
}