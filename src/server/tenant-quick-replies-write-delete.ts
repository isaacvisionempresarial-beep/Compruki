import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingTable } from "@/server/tenant-quick-replies-shared";

export async function deleteTenantQuickReply(
  id: string,
  tenantId?: string,
): Promise<{ error: string | null }> {
  const tid = tenantId ?? (await getPilotTenantId());
  const supabase = createAdminSupabase();
  const { error } = await supabase
    .from("tenant_quick_replies")
    .delete()
    .eq("tenant_id", tid)
    .eq("id", id);
  if (error) {
    if (missingTable(error.message)) {
      return { error: "Falta la migración 026_tenant_quick_replies.sql." };
    }
    return { error: error.message };
  }
  return { error: null };
}