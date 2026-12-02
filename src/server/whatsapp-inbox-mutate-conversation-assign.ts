import { syncOpenFollowupsFromConversation } from "@/server/followups";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";
import { updateConversationAssignee } from "@/server/whatsapp-inbox-mutate-conversation-assign-update";
export async function assignConversation(tenantId: string, conversationId: string, assignedTo: string): Promise<{ syncWarning: string | null }> {
  const value = assignedTo.trim(), existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const phone = await updateConversationAssignee(tenantId, conversationId, value);
  if (!phone) return { syncWarning: null };
  const sync = await syncOpenFollowupsFromConversation({ tenantId, phone, assignedTo: value, previousAssignedTo: existing.assignedTo, assignScope: "soft" });
  return { syncWarning: sync.error ? "Chat actualizado; no se pudo espejar el responsable al CRM." : null };
}
