import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapConversation, type InboxConversation } from "@/server/whatsapp-inbox-core";
import {
  selectConversationOne,
  selectConversationRows,
} from "@/server/whatsapp-inbox-read-conversations-query-select";

export async function queryInboxConversationList(tenantId: string, limit: number): Promise<InboxConversation[]> {
  const supabase = createAdminSupabase();
  const rows = await selectConversationRows((select) =>
    supabase
      .from("whatsapp_conversations")
      .select(select)
      .eq("tenant_id", tenantId)
      .order("last_message_at", { ascending: false })
      .limit(limit),
  );
  if (!rows) return [];
  return rows.map(mapConversation);
}

export async function queryInboxConversationsByPhones(
  tenantId: string,
  phones: string[],
): Promise<InboxConversation[]> {
  const supabase = createAdminSupabase();
  const rows = await selectConversationRows((select) =>
    supabase.from("whatsapp_conversations").select(select).eq("tenant_id", tenantId).in("phone", phones),
  );
  if (!rows) return [];
  return rows.map(mapConversation);
}

export async function queryInboxConversationOne(
  tenantId: string,
  conversationId: string,
): Promise<InboxConversation | null> {
  const supabase = createAdminSupabase();
  return selectConversationOne((select) =>
    supabase
      .from("whatsapp_conversations")
      .select(select)
      .eq("tenant_id", tenantId)
      .eq("id", conversationId)
      .maybeSingle(),
  );
}
