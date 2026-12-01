import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingFaqTable } from "@/server/tenant-faq-types";

export async function probeTenantFaqTable(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("tenant_faq_entries").select("id").limit(1);
    return !error || !missingFaqTable(error.message);
  } catch { return false; }
}
