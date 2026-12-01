import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapInboxMessage, type InboxMessage } from "@/server/whatsapp-inbox-core";
import { getInboxConversation } from "@/server/whatsapp-inbox-read-conversations";

export { getInboxMessageById } from "@/server/whatsapp-inbox-read-message-by-id";

const FIELDS = "id, wa_message_id, direction, body, message_type, delivery_status, delivery_detail, created_by, created_at";
const mapRows = (rows: unknown[]) => rows.map((row) => mapInboxMessage(row as Record<string, unknown>));

export async function listInboxMessages(tenantId: string, conversationId: string, limit = 120): Promise<InboxMessage[]> {
  const supabase = createAdminSupabase();
  const query = (column: "conversation_id" | "phone", value: string) => supabase
    .from("whatsapp_messages").select(FIELDS).eq("tenant_id", tenantId).eq(column, value)
    .neq("message_type", "status").order("created_at", { ascending: true }).limit(limit);
  const { data, error } = await query("conversation_id", conversationId);
  if (!error) return mapRows(data ?? []);
  // Fallback por teléfono si aún no hay conversation_id poblado
  const conversation = await getInboxConversation(tenantId, conversationId);
  const byPhone = conversation ? await query("phone", conversation.phone) : null;
  return byPhone && !byPhone.error && byPhone.data ? mapRows(byPhone.data) : [];
}
