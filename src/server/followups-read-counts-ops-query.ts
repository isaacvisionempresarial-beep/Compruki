import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
export async function queryOpenFollowupOpsRows(today: string, tomorrow: string, actorUserId: string) {
  const tenantId = await getPilotTenantId(), supabase = createAdminSupabase();
  const openBase = () => supabase.from("followup_tasks").select("id", { count: "exact", head: true }).eq("tenant_id", tenantId).eq("status", "open");
  return Promise.all([
    openBase(), openBase().not("due_at", "is", null).lt("due_at", today), openBase().gte("due_at", today).lt("due_at", tomorrow), openBase().eq("priority", "high"),
    actorUserId ? openBase().eq("assigned_to", actorUserId) : Promise.resolve({ count: 0, error: null as null }),
  ]);
}
