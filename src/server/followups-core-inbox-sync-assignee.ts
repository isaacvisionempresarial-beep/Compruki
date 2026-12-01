import { shouldMirrorFollowupAssigneeToConversation } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  phoneCandidates,
  type SyncResult,
} from "@/server/followups-core-inbox-sync-phones";

export async function syncInboxAssigneeByPhone(
  tenantId: string,
  phoneRaw: string,
  assignedTo: string,
  previousFollowupAssignee = "",
): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(phoneRaw);
    if (phones.length === 0) return { error: null };
    const supabase = createAdminSupabase();
    const now = new Date().toISOString();
    const listed = await supabase
      .from("whatsapp_conversations")
      .select("id, assigned_to")
      .eq("tenant_id", tenantId)
      .in("phone", phones);
    if (listed.error) return { error: listed.error.message };
    if (!listed.data?.length) return { error: null };
    const ids = listed.data
      .filter((row) =>
        shouldMirrorFollowupAssigneeToConversation(
          String(row.assigned_to ?? ""),
          previousFollowupAssignee,
        ),
      )
      .map((row) => String(row.id))
      .filter(Boolean);
    if (ids.length === 0) return { error: null };
    const updated = await supabase
      .from("whatsapp_conversations")
      .update({ assigned_to: assignedTo, updated_at: now })
      .in("id", ids);
    if (updated.error) return { error: updated.error.message };
    return { error: null };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo espejar el responsable al Inbox.",
    };
  }
}
