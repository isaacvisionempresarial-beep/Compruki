import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingCrmProColumn, type SyncResult } from "@/server/followups-core";

export async function listOpenFollowupsForSoftSync(input: {
  tenantId: string;
  phones: string[];
  patch: Record<string, unknown>;
  softStage: boolean;
}): Promise<SyncResult | { rows: Array<{ id: unknown; assigned_to: unknown; stage: unknown }> }> {
  const supabase = createAdminSupabase();
  const listed = await supabase
    .from("followup_tasks")
    .select("id, assigned_to, stage")
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", input.phones);
  if (listed.error) {
    if (missingCrmProColumn(listed.error.message) && input.patch.stage && !input.softStage) {
      const fallback = await supabase
        .from("followup_tasks")
        .update({ stage: input.patch.stage })
        .eq("tenant_id", input.tenantId)
        .eq("status", "open")
        .in("phone", input.phones);
      if (fallback.error) return { error: fallback.error.message };
      return { error: null };
    }
    return { error: listed.error.message };
  }
  return { rows: listed.data ?? [] };
}
