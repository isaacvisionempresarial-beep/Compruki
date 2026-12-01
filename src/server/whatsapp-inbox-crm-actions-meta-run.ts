import { updateFollowupMeta } from "@/server/followups";
import { dueAtFromInboxPreset, readInboxFollowupPriority } from "@/server/whatsapp-inbox-crm-actions-shared";
import { inboxFollowupDueOkMessage } from "@/server/whatsapp-inbox-crm-actions-meta-due";
import { revalidateInboxCrm } from "@/server/whatsapp-inbox-crm-actions-meta-revalidate";
import { pack, type InboxActionState } from "@/server/whatsapp-inbox-pack";

export async function runUpdateInboxFollowupMeta(tenantId: string, formData: FormData): Promise<InboxActionState> {
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignedTo = String(formData.get("assignedTo") || "");
  const dueAt = dueAtFromInboxPreset(duePreset, dueAtRaw);
  const reply = async (error: string | null, ok: string | null): Promise<InboxActionState> => ({
    ...(await pack(tenantId, conversationId || null)), error, ok, draft: null,
  });
  try {
    const result = await updateFollowupMeta({ id: followupId, dueAt, priority, assignedTo });
    if (result.error) return await reply(result.error, null);
    revalidateInboxCrm();
    return await reply(null, result.syncWarning || inboxFollowupDueOkMessage(duePreset));
  } catch (error) {
    return await reply(error instanceof Error ? error.message : "No se pudo actualizar el seguimiento.", null);
  }
}
