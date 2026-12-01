import { createAdminSupabase } from "@/lib/supabase/admin";
import { insertWhatsAppConversation } from "@/server/whatsapp/connection-messages-conversation-insert";

export async function upsertWhatsAppConversation(
  tenantId: string,
  input: {
    phone: string;
    contactName?: string;
    preview: string;
    direction: "inbound" | "outbound";
    bumpUnread?: boolean;
  },
): Promise<string | null> {
  const phone = input.phone.trim();
  if (!phone) return null;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  const { data: existing } = await supabase
    .from("whatsapp_conversations")
    .select("id, unread_count, contact_name")
    .eq("tenant_id", tenantId)
    .eq("phone", phone)
    .maybeSingle();

  if (existing?.id) {
    const unread = input.bumpUnread ? Number(existing.unread_count || 0) + 1 : Number(existing.unread_count || 0);
    await supabase
      .from("whatsapp_conversations")
      .update({
        contact_name: input.contactName?.trim() || existing.contact_name || "",
        last_message_at: now,
        last_message_preview: input.preview.slice(0, 180),
        last_direction: input.direction,
        unread_count: unread,
        status: "open",
        updated_at: now,
      })
      .eq("id", existing.id);
    return String(existing.id);
  }

  return insertWhatsAppConversation(tenantId, { ...input, phone });
}
