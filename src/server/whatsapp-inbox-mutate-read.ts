import { createAdminSupabase } from "@/lib/supabase/admin";
import { signalWhatsAppReadReceipt } from "@/server/whatsapp-inbox-mutate-read-receipt";

export { assertCustomerServiceWindow } from "@/server/whatsapp-inbox-mutate-window";
export { signalWhatsAppReadReceipt };

export async function markConversationRead(tenantId: string, conversationId: string) {
  await createAdminSupabase().from("whatsapp_conversations").update({ unread_count: 0, updated_at: new Date().toISOString() }).eq("tenant_id", tenantId).eq("id", conversationId);
  await signalWhatsAppReadReceipt(tenantId, conversationId, { typing: false });
}

export async function markAllInboxRead(tenantId: string): Promise<number> {
  const { data, error } = await createAdminSupabase().from("whatsapp_conversations").update({ unread_count: 0, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId).gt("unread_count", 0).select("id");
  if (error) throw new Error(error.message);
  return data?.length ?? 0;
}
