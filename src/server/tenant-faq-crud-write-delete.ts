import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingFaqTable } from "@/server/tenant-faq-types";

export async function deleteTenantFaqEntry(id: string, tenantId?: string): Promise<{ error: string | null }> {
  const tid = tenantId ?? (await getPilotTenantId());
  const supabase = createAdminSupabase();
  const { error } = await supabase.from("tenant_faq_entries").delete().eq("tenant_id", tid).eq("id", id);
  if (error) return { error: missingFaqTable(error.message) ? "Falta la migración 024_whatsapp_bot_faq.sql." : error.message };
  return { error: null };
}
