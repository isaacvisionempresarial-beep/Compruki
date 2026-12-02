import { getPilotTenantId } from "@/server/tenant";
import { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies-read";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { insertQuickReplySeeds } from "@/server/tenant-quick-replies-write-seeds-insert";
export async function ensureQuickReplySeeds(tenantId?: string): Promise<number> {
  const id = tenantId ?? (await getPilotTenantId());
  if (!(await probeTenantQuickRepliesTable())) return 0;
  try {
    const { count, error } = await createAdminSupabase().from("tenant_quick_replies").select("id", { count: "exact", head: true }).eq("tenant_id", id);
    if (error || (count ?? 0) > 0) return 0;
  } catch { return 0; }
  return insertQuickReplySeeds(id);
}
