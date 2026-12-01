import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapInboxMessage, type InboxMessage } from "@/server/whatsapp-inbox-core";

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
