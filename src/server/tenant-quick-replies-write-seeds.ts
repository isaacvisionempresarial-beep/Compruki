import { INBOX_QUICK_REPLIES } from "@/lib/inbox-quick-replies";
import { getPilotTenantId } from "@/server/tenant";
import { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies-read";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { upsertTenantQuickReply } from "@/server/tenant-quick-replies-write-upsert";

export async function ensureQuickReplySeeds(tenantId?: string): Promise<number> {
  const id = tenantId ?? (await getPilotTenantId());
  const ready = await probeTenantQuickRepliesTable();
  if (!ready) return 0;
  try {
    const supabase = createAdminSupabase();
    const { count, error } = await supabase
      .from("tenant_quick_replies")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", id);
    if (error || (count ?? 0) > 0) return 0;
  } catch {
    return 0;
  }
  let added = 0;
  for (const [index, seed] of INBOX_QUICK_REPLIES.entries()) {
    const result = await upsertTenantQuickReply({
      tenantId: id,
      category: seed.category,
      label: seed.label,
      body: seed.text,
      enabled: true,
      sortOrder: (index + 1) * 10,
    });
    if (!result.error) added += 1;
  }
  return added;
}