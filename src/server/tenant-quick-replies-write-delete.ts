import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingTable } from "@/server/tenant-quick-replies-shared";

export async function deleteTenantQuickReply(id: string, tenantId?: string): Promise<{ error: string | null }> {
  const tid = tenantId ?? (await getPilotTenantId());
  const { error } = await createAdminSupabase().from("tenant_quick_replies").delete().eq("tenant_id", tid).eq("id", id);
  if (error) return { error: missingTable(error.message) ? "Falta la migración 026_tenant_quick_replies.sql." : error.message };
  return { error: null };
}
