import { createAdminSupabase } from "@/lib/supabase/admin";

export function inboxOpenCountQuery(tenantId: string) {
  const supabase = createAdminSupabase();
  return () =>
    supabase
      .from("whatsapp_conversations")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenantId)
      .neq("status", "closed");
}
