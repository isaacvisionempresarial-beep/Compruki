import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapInboxMessage, type InboxMessage } from "@/server/whatsapp-inbox-core";
import { getInboxConversation } from "@/server/whatsapp-inbox-read-conversations";

export async function listInboxMessages(tenantId: string, conversationId: string, limit = 120): Promise<InboxMessage[]> {
  const supabase = createAdminSupabase();
  const fields =
    "id, wa_message_id, direction, body, message_type, delivery_status, delivery_detail, created_by, created_at";
  const { data, error } = await supabase
    .from("whatsapp_messages")
    .select(fields)
    .eq("tenant_id", tenantId)
    .eq("conversation_id", conversationId)
    .neq("message_type", "status")
    .order("created_at", { ascending: true })
    .limit(limit);
  if (error) {
    // Fallback por teléfono si aún no hay conversation_id poblado
    const conversation = await getInboxConversation(tenantId, conversationId);
    if (!conversation) return [];
    const byPhone = await supabase
      .from("whatsapp_messages")
      .select(fields)
      .eq("tenant_id", tenantId)
      .eq("phone", conversation.phone)
      .neq("message_type", "status")
      .order("created_at", { ascending: true })
      .limit(limit);
    if (byPhone.error || !byPhone.data) return [];
    return byPhone.data.map((row) => mapInboxMessage(row as Record<string, unknown>));
  }
  return (data ?? []).map((row) => mapInboxMessage(row as Record<string, unknown>));
}

export async function getInboxMessageById(
  tenantId: string,
  messageId: string,
): Promise<InboxMessage | null> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_messages")
    .select(
      "id, wa_message_id, direction, body, message_type, delivery_status, delivery_detail, created_by, created_at",
    )
    .eq("tenant_id", tenantId)
    .eq("id", messageId)
    .maybeSingle();
  if (error || !data) return null;
  return mapInboxMessage(data as Record<string, unknown>);
}