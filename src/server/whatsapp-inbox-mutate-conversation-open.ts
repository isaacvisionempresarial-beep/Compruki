import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  normalizeWaPhone,
  upsertWhatsAppConversation,
} from "@/server/whatsapp/connection";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";

export async function updateConversationContactName(
  tenantId: string,
  conversationId: string,
  contactName: string,
) {
  const supabase = createAdminSupabase();
  const name = contactName.trim().slice(0, 80);
  const { error } = await supabase
    .from("whatsapp_conversations")
    .update({
      contact_name: name,
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId);
  if (error) throw new Error(error.message);
}

export async function openConversationByPhone(
  tenantId: string,
  phoneRaw: string,
  contactName = "",
): Promise<InboxConversation> {
  const phone = normalizeWaPhone(phoneRaw);
  if (!phone) throw new Error("Celular inválido.");
  const id = await upsertWhatsAppConversation(tenantId, {
    phone,
    contactName,
    preview: "",
    direction: "outbound",
    bumpUnread: false,
  });
  if (!id) throw new Error("Falta la migración 021_whatsapp_inbox_crm.sql.");
  const conversation = await getInboxConversation(tenantId, id);
  if (!conversation) throw new Error("No se pudo abrir la conversación.");
  return conversation;
}