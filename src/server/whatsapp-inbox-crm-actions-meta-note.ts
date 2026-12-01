"use server";

import { updateFollowupMeta } from "@/server/followups";
import { revalidateInboxCrm } from "@/server/whatsapp-inbox-crm-actions-meta-revalidate";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function updateInboxFollowupNoteAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const note = String(formData.get("note") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  try {
    const result = await updateFollowupMeta({ id: followupId, note });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidateInboxCrm();
    const data = await pack(access.tenantId, conversationId || null);
    return { ...data, error: null, ok: "Nota CRM actualizada.", draft: null };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo actualizar la nota.",
      ok: null,
      draft: null,
    };
  }
}
