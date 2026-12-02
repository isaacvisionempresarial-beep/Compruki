import { createAdminSupabase } from "@/lib/supabase/admin";

/** Chats con al menos 1 no leído (badge de filtro, no suma de mensajes). */
export async function countInboxUnreadConversations(tenantId: string): Promise<number> {
  try {
    const supabase = createAdminSupabase();
    const { count, error } = await supabase.from("whatsapp_conversations").select("id", { count: "exact", head: true }).eq("tenant_id", tenantId).gt("unread_count", 0);
    if (error || typeof count !== "number") return 0;
    return count;
  } catch { return 0; }
}
