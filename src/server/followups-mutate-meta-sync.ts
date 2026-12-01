import { createAdminSupabase } from "@/lib/supabase/admin";
import { syncInboxAssigneeByPhone } from "@/server/followups-core";
import { followupMetaDbError } from "@/server/followups-mutate-meta-errors";

type AssigneeContext = { error: string | null; previousAssignee: string; phoneForSync: string };

export async function loadFollowupAssigneeContext(tenantId: string, id: string): Promise<AssigneeContext> {
  const supabase = createAdminSupabase();
  const existing = await supabase
    .from("followup_tasks")
    .select("phone, assigned_to")
    .eq("tenant_id", tenantId).eq("id", id).eq("status", "open")
    .maybeSingle();
  if (existing.error) return { error: followupMetaDbError(existing.error.message), previousAssignee: "", phoneForSync: "" };
  if (!existing.data) return { error: "Seguimiento no encontrado o ya cerrado.", previousAssignee: "", phoneForSync: "" };
  return {
    error: null,
    previousAssignee: String(existing.data.assigned_to ?? ""),
    phoneForSync: String(existing.data.phone ?? ""),
  };
}

export async function syncFollowupAssignee(
  tenantId: string, phone: string, assignedTo: string, previousAssignee: string,
): Promise<string | null> {
  const sync = await syncInboxAssigneeByPhone(tenantId, phone, assignedTo.trim(), previousAssignee);
  if (sync.error) return "CRM actualizado; no se pudo espejar el responsable al Inbox.";
  return null;
}
