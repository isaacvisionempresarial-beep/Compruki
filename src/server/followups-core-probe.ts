import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingTable } from "@/server/followups-core-types";

export { probeFollowupPipeline, probeFollowupCrmPro } from "@/server/followups-core-probe-crm";

export async function probeFollowupsTable(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("followup_tasks").select("id").eq("tenant_id", await getPilotTenantId()).limit(1);
    return !error || !missingTable(error.message);
  } catch { return false; }
}
