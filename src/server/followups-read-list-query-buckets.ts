import { createAdminSupabase } from "@/lib/supabase/admin";
import { SELECT_PRO } from "@/server/followups-core";
export function queryOpenFollowupBuckets(tenantId: string, capped: number, today: string, tomorrow: string) {
  const supabase = createAdminSupabase();
  const openPro = () => supabase.from("followup_tasks").select(SELECT_PRO).eq("tenant_id", tenantId).eq("status", "open");
  return Promise.all([
    openPro().not("due_at", "is", null).lt("due_at", today).order("due_at", { ascending: true }).limit(capped),
    openPro().gte("due_at", today).lt("due_at", tomorrow).order("due_at", { ascending: true }).limit(capped),
    openPro().eq("priority", "high").order("created_at", { ascending: false }).limit(capped),
    openPro().order("created_at", { ascending: false }).limit(capped),
  ]);
}
