import { createAdminSupabase } from "@/lib/supabase/admin";
type ConversationInput = { contactName?: string; preview: string; direction: "inbound" | "outbound"; bumpUnread?: boolean };
export async function bumpExistingWhatsAppConversation(existing: { id: string; unread_count: number | null; contact_name: string | null }, input: ConversationInput): Promise<string> {
  const now = new Date().toISOString(), unread = input.bumpUnread ? Number(existing.unread_count || 0) + 1 : Number(existing.unread_count || 0);
  await createAdminSupabase().from("whatsapp_conversations").update({
    contact_name: input.contactName?.trim() || existing.contact_name || "",
    last_message_at: now, last_message_preview: input.preview.slice(0, 180), last_direction: input.direction,
    unread_count: unread, status: "open", updated_at: now,
  }).eq("id", existing.id);
  return String(existing.id);
}
