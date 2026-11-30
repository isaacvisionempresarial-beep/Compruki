import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
} from "@/server/followups-core-types";

export async function probeFollowupsTable(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("followup_tasks").select("id").eq("tenant_id", tenantId).limit(1);
    if (!error) return true;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}

/** True si existe la columna stage (migración 014). */
export async function probeFollowupPipeline(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("followup_tasks")
      .select("stage")
      .eq("tenant_id", tenantId)
      .limit(1);
    if (!error) return true;
    if (missingStageColumn(error.message)) return false;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}

/** True si existen assigned_to / due_at (migración 022). */
export async function probeFollowupCrmPro(): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase
      .from("followup_tasks")
      .select("assigned_to, due_at, priority")
      .eq("tenant_id", tenantId)
      .limit(1);
    if (!error) return true;
    if (missingCrmProColumn(error.message)) return false;
    return !missingTable(error.message);
  } catch {
    return false;
  }
}