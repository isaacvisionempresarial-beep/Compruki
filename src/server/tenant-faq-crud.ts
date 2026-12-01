import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { mapFaqRow, missingFaqTable, type TenantFaqEntry } from "@/server/tenant-faq-types";

export { deleteTenantFaqEntry, upsertTenantFaqEntry } from "@/server/tenant-faq-crud-write";
export { probeTenantFaqTable } from "@/server/tenant-faq-crud-probe";

export async function listTenantFaq(tenantId?: string): Promise<TenantFaqEntry[]> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("tenant_faq_entries").select("id, category, question, answer, keywords, enabled, sort_order, updated_at")
      .eq("tenant_id", id).order("sort_order", { ascending: true }).limit(500);
    if (error) { if (missingFaqTable(error.message)) return []; throw new Error(error.message); }
    return (data ?? []).map((row) => mapFaqRow(row as Record<string, unknown>));
  } catch { return []; }
}
