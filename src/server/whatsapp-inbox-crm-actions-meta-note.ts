"use server";

import { updateFollowupMeta } from "@/server/followups";
import { revalidateInboxCrm } from "@/server/whatsapp-inbox-crm-actions-meta-revalidate";
import { emptyInboxAction, pack, requireWhatsAppAccess, type InboxActionState } from "@/server/whatsapp-inbox-pack";

export async function updateInboxFollowupNoteAction(_state: InboxActionState, formData: FormData): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess(); if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || ""), followupId = String(formData.get("followupId") || ""), note = String(formData.get("note") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  const reply = async (error: string | null, ok: string | null): Promise<InboxActionState> => ({ ...(await pack(access.tenantId, conversationId || null)), error, ok, draft: null });
  try {
    const result = await updateFollowupMeta({ id: followupId, note }); if (result.error) return await reply(result.error, null);
    revalidateInboxCrm(); return await reply(null, "Nota CRM actualizada.");
  } catch (error) { return await reply(error instanceof Error ? error.message : "No se pudo actualizar la nota.", null); }
}
