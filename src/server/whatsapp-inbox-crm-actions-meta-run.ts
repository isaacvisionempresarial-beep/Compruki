import { updateFollowupMeta } from "@/server/followups";
import {
  dueAtFromInboxPreset,
  readInboxFollowupPriority,
} from "@/server/whatsapp-inbox-crm-actions-shared";
import { inboxFollowupDueOkMessage } from "@/server/whatsapp-inbox-crm-actions-meta-due";
import { revalidateInboxCrm } from "@/server/whatsapp-inbox-crm-actions-meta-revalidate";
import { pack, type InboxActionState } from "@/server/whatsapp-inbox-pack";

export async function runUpdateInboxFollowupMeta(
  tenantId: string,
  formData: FormData,
): Promise<InboxActionState> {
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignedTo = String(formData.get("assignedTo") || "");
  const dueAt = dueAtFromInboxPreset(duePreset, dueAtRaw);
  try {
    const result = await updateFollowupMeta({
      id: followupId,
      dueAt,
      priority,
      assignedTo,
    });
    if (result.error) {
      const data = await pack(tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidateInboxCrm();
    const data = await pack(tenantId, conversationId || null);
    if (result.syncWarning) {
      return { ...data, error: null, ok: result.syncWarning, draft: null };
    }
    return { ...data, error: null, ok: inboxFollowupDueOkMessage(duePreset), draft: null };
  } catch (error) {
    const data = await pack(tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento.",
      ok: null,
      draft: null,
    };
  }
}
