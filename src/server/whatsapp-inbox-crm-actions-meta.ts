"use server";

import { emptyInboxAction, requireWhatsAppAccess, type InboxActionState } from "@/server/whatsapp-inbox-pack";
import { runUpdateInboxFollowupMeta } from "@/server/whatsapp-inbox-crm-actions-meta-run";

export { updateInboxFollowupNoteAction } from "@/server/whatsapp-inbox-crm-actions-meta-note";

export async function updateInboxFollowupMetaAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const followupId = String(formData.get("followupId") || "");
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  return runUpdateInboxFollowupMeta(access.tenantId, formData);
}
