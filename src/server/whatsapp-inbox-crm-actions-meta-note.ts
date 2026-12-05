"use server";
import { appendFollowupNote } from "@/server/followups";
import { revalidateInboxCrm } from "@/server/whatsapp-inbox-crm-actions-meta-revalidate";
import { type InboxActionState } from "@/server/whatsapp-inbox-pack";
import { emptyInboxAction } from "@/server/whatsapp-inbox-pack-types-action";
import { pack } from "@/server/whatsapp-inbox-pack-core-pack";
import { requireWhatsAppAccess } from "@/server/whatsapp-inbox-pack-core-access";

export async function updateInboxFollowupNoteAction(_state: InboxActionState, formData: FormData): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const note = String(formData.get("note") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  const reply = async (error: string | null, ok: string | null): Promise<InboxActionState> => ({
    ...(await pack(access.tenantId, conversationId || null)),
    error,
    ok,
    draft: null,
  });
  try {
    const result = await appendFollowupNote({ id: followupId, text: note, createdBy: access.actorName });
    if (result.error) return await reply(result.error, null);
    revalidateInboxCrm();
    return await reply(null, "Nota CRM agregada.");
  } catch (error) {
    return await reply(error instanceof Error ? error.message : "No se pudo actualizar la nota.", null);
  }
}
