import { INBOX_QUICK_REPLIES, type InboxQuickReply } from "@/lib/inbox-quick-replies";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { mapRow } from "@/server/tenant-quick-replies-shared";

export { listTenantQuickRepliesAll } from "@/server/tenant-quick-replies-read-all";
export { probeTenantQuickRepliesTable } from "@/server/tenant-quick-replies-read-probe";

export async function listTenantQuickReplies(tenantId?: string): Promise<InboxQuickReply[]> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("tenant_quick_replies").select("id, category, label, body, enabled, sort_order").eq("tenant_id", id).eq("enabled", true)
      .order("sort_order", { ascending: true }).order("created_at", { ascending: true }).limit(200);
    if (error) throw new Error(error.message);
    const rows = (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
    return rows.length > 0 ? rows : INBOX_QUICK_REPLIES;
  } catch { return INBOX_QUICK_REPLIES; }
}
