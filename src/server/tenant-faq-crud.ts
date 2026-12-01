import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapFaqRow,
  missingFaqTable,
  type TenantFaqEntry,
} from "@/server/tenant-faq-types";
export {
  deleteTenantFaqEntry,
  upsertTenantFaqEntry,
} from "@/server/tenant-faq-crud-write";

export async function probeTenantFaqTable(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("tenant_faq_entries").select("id").limit(1);
    if (!error) return true;
    return !missingFaqTable(error.message);
  } catch {
    return false;
  }
}

export async function listTenantFaq(tenantId?: string): Promise<TenantFaqEntry[]> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("tenant_faq_entries")
      .select("id, category, question, answer, keywords, enabled, sort_order, updated_at")
      .eq("tenant_id", id)
      .order("sort_order", { ascending: true })
      .limit(500);
    if (error) {
      if (missingFaqTable(error.message)) return [];
      throw new Error(error.message);
    }
    return (data ?? []).map((row) => mapFaqRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}