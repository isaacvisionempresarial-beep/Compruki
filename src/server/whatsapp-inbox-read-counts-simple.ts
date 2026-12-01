import { createAdminSupabase } from "@/lib/supabase/admin";

export { countInboxNavAttention } from "@/server/whatsapp-inbox-read-counts-simple-nav";

export async function countInboxUnread(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_conversations")
      .select("unread_count")
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0)
      .limit(500);
    if (error || !data) return 0;
    return data.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
  } catch {
    return 0;
  }
}

/** Chats con al menos 1 no leído (badge de filtro, no suma de mensajes). */
export async function countInboxUnreadConversations(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { count, error } = await supabase
      .from("whatsapp_conversations")
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenantId)
      .gt("unread_count", 0);
    if (error || typeof count !== "number") return 0;
    return count;
  } catch {
    return 0;
  }
}
