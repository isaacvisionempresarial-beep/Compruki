import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingCrmProColumn, type SyncResult } from "@/server/followups-core";

export async function syncOpenFollowupsAll(input: {
  tenantId: string;
  phones: string[];
  patch: Record<string, unknown>;
}): Promise<SyncResult> {
  const supabase = createAdminSupabase();
  const withPro = await supabase
    .from("followup_tasks")
    .update(input.patch)
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", input.phones);

  if (withPro.error && missingCrmProColumn(withPro.error.message) && input.patch.stage) {
    const fallback = await supabase
      .from("followup_tasks")
      .update({ stage: input.patch.stage })
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", input.phones);
    if (fallback.error) return { error: fallback.error.message };
    return { error: null };
  }
  if (withPro.error) return { error: withPro.error.message };
  return { error: null };
}
