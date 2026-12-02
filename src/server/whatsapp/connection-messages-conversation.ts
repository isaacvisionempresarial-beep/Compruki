import { createAdminSupabase } from "@/lib/supabase/admin";
import { bumpExistingWhatsAppConversation } from "@/server/whatsapp/connection-messages-conversation-bump";
import { insertWhatsAppConversation } from "@/server/whatsapp/connection-messages-conversation-insert";
export async function upsertWhatsAppConversation(tenantId: string, input: { phone: string; contactName?: string; preview: string; direction: "inbound" | "outbound"; bumpUnread?: boolean }): Promise<string | null> {
  const phone = input.phone.trim();
  if (!phone) return null;
  const { data: existing } = await createAdminSupabase().from("whatsapp_conversations").select("id, unread_count, contact_name").eq("tenant_id", tenantId).eq("phone", phone).maybeSingle();
  if (existing?.id) return bumpExistingWhatsAppConversation(existing, input);
  return insertWhatsAppConversation(tenantId, { ...input, phone });
}
