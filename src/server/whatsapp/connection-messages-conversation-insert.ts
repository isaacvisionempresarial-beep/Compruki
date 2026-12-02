import { createAdminSupabase } from "@/lib/supabase/admin";
import { conversationInsertRow } from "@/server/whatsapp/connection-messages-conversation-row";
export async function insertWhatsAppConversation(tenantId: string, input: { phone: string; contactName?: string; preview: string; direction: "inbound" | "outbound"; bumpUnread?: boolean }): Promise<string | null> {
  const { data, error } = await createAdminSupabase().from("whatsapp_conversations").insert(conversationInsertRow(tenantId, input)).select("id").maybeSingle();
  if (error) {
    // Tabla 021 aún no aplicada: no bloquea Fase 1.
    if (/whatsapp_conversations|schema cache|does not exist/i.test(error.message)) return null;
    throw new Error(error.message);
  }
  return data?.id ? String(data.id) : null;
}
