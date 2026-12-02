import { createAdminSupabase } from "@/lib/supabase/admin";

export { countInboxNavAttention } from "@/server/whatsapp-inbox-read-counts-simple-nav";
export { countInboxUnreadConversations } from "@/server/whatsapp-inbox-read-counts-simple-chats";

export async function countInboxUnread(tenantId: string): Promise<number> {
  try {
    const { data, error } = await createAdminSupabase().from("whatsapp_conversations").select("unread_count").eq("tenant_id", tenantId).gt("unread_count", 0).limit(500);
    return error || !data ? 0 : data.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
  } catch { return 0; }
}
