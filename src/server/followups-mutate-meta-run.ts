import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { FollowupPriority } from "@/server/followups-core";
import { followupMetaDbError } from "@/server/followups-mutate-meta-errors";
import { loadFollowupAssigneeContext, syncFollowupAssignee } from "@/server/followups-mutate-meta-sync";

export async function runFollowupMetaUpdate(input: {
  id: string; assignedTo?: string; dueAt?: string | null; priority?: FollowupPriority;
  note?: string; patch: Record<string, unknown>;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  try {
    const tenantId = await getPilotTenantId();
    const ctx = input.assignedTo !== undefined ? await loadFollowupAssigneeContext(tenantId, input.id) : null;
    if (ctx?.error) return { error: ctx.error };
    const [previousAssignee, phoneForSync] = [ctx?.previousAssignee ?? "", ctx?.phoneForSync ?? ""];
    const { data, error } = await createAdminSupabase().from("followup_tasks").update(input.patch)
      .eq("tenant_id", tenantId).eq("id", input.id).eq("status", "open").select("phone").maybeSingle();
    if (error) return { error: followupMetaDbError(error.message) };
    const phone = phoneForSync || String(data?.phone ?? "");
    const syncWarning = phone && input.assignedTo !== undefined ? await syncFollowupAssignee(tenantId, phone, input.assignedTo, previousAssignee) : null;
    return { error: null, syncWarning };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento." }; }
}
