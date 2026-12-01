import { createAdminSupabase } from "@/lib/supabase/admin";

/** Badge del menú: lo mayor entre no leídos y chats por responder. */
export async function countInboxNavAttention(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const [unreadRows, awaitingRows] = await Promise.all([
      supabase
        .from("whatsapp_conversations")
        .select("unread_count")
        .eq("tenant_id", tenantId)
        .gt("unread_count", 0)
        .limit(500),
      supabase
        .from("whatsapp_conversations")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .eq("last_direction", "inbound")
        .neq("status", "closed"),
    ]);
    if (unreadRows.error && awaitingRows.error) return 0;
    const unread = (unreadRows.data ?? []).reduce(
      (sum, row) => sum + Number(row.unread_count || 0),
      0,
    );
    const awaiting = awaitingRows.count ?? 0;
    return Math.max(unread, awaiting);
  } catch {
    return 0;
  }
}
