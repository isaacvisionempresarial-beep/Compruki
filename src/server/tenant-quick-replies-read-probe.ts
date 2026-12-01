import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingTable } from "@/server/tenant-quick-replies-shared";

export async function probeTenantQuickRepliesTable(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("tenant_quick_replies").select("id").limit(1);
    return !error || !missingTable(error.message);
  } catch { return false; }
}
