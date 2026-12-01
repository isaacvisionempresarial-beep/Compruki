import { createAdminSupabase } from "@/lib/supabase/admin";
import { syncOpenFollowupsFromConversation } from "@/server/followups";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";

export async function assignConversation(
  tenantId: string,
  conversationId: string,
  assignedTo: string,
): Promise<{ syncWarning: string | null }> {
  const supabase = createAdminSupabase();
  const value = assignedTo.trim();
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousAssignedTo = existing.assignedTo;
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      assigned_to: value,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  let syncWarning: string | null = null;
  if (data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      assignedTo: value,
      previousAssignedTo,
      assignScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar el responsable al CRM.";
    }
  }
  return { syncWarning };
}
