import { createAdminSupabase } from "@/lib/supabase/admin";

export async function updateConversationContactName(tenantId: string, conversationId: string, contactName: string) {
  const name = contactName.trim().slice(0, 80);
  const { error } = await createAdminSupabase().from("whatsapp_conversations")
    .update({ contact_name: name, updated_at: new Date().toISOString() }).eq("tenant_id", tenantId).eq("id", conversationId);
  if (error) throw new Error(error.message);
}
