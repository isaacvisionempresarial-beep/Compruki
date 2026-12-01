import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingCrmProColumn, missingStageColumn, missingTable } from "@/server/followups-core-types";

async function probeColumns(columns: string, missingColumn: (message: string) => boolean): Promise<boolean> {
  try {
    const tenantId = await getPilotTenantId();
    const { error } = await createAdminSupabase().from("followup_tasks").select(columns).eq("tenant_id", tenantId).limit(1);
    return !error || (!missingColumn(error.message) && !missingTable(error.message));
  } catch { return false; }
}

/** True si existe la columna stage (migración 014). */
export const probeFollowupPipeline = (): Promise<boolean> => probeColumns("stage", missingStageColumn);

/** True si existen assigned_to / due_at (migración 022). */
export const probeFollowupCrmPro = (): Promise<boolean> => probeColumns("assigned_to, due_at, priority", missingCrmProColumn);
