import { createAdminSupabase } from "@/lib/supabase/admin";

export { countInboxNavAttention } from "@/server/whatsapp-inbox-read-counts-simple-nav";
export { countInboxUnreadConversations } from "@/server/whatsapp-inbox-read-counts-simple-chats";

export async function countInboxUnread(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase.from("whatsapp_conversations").select("unread_count").eq("tenant_id", tenantId).gt("unread_count", 0).limit(500);
    if (error || !data) return 0;
    return data.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
  } catch { return 0; }
}
