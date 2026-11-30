import { createAdminSupabase } from "@/lib/supabase/admin";
import { upsertWhatsAppConversation } from "@/server/whatsapp/connection-messages-conversation";

export async function insertWhatsAppMessage(
  tenantId: string,
  input: {
    waMessageId: string;
    direction: "inbound" | "outbound";
    phone: string;
    contactName?: string;
    body: string;
    messageType?: string;
    deliveryStatus?: string;
    deliveryDetail?: string;
    createdBy?: string;
  },
): Promise<string | null> {
  const supabase = createAdminSupabase();
  const isStatus = (input.messageType ?? "text") === "status";
  const conversationId = isStatus
    ? null
    : await upsertWhatsAppConversation(tenantId, {
        phone: input.phone,
        contactName: input.contactName,
        preview: input.body,
        direction: input.direction,
        bumpUnread: input.direction === "inbound",
      });

  const { error } = await supabase.from("whatsapp_messages").upsert(
    {
      tenant_id: tenantId,
      wa_message_id: input.waMessageId,
      direction: input.direction,
      phone: input.phone,
      contact_name: input.contactName ?? "",
      body: input.body,
      message_type: input.messageType ?? "text",
      delivery_status: input.deliveryStatus ?? (input.direction === "inbound" ? "received" : "sent"),
      delivery_detail: input.deliveryDetail ?? "",
      created_by: input.createdBy ?? "",
      ...(conversationId ? { conversation_id: conversationId } : {}),
    },
    { onConflict: "tenant_id,wa_message_id", ignoreDuplicates: true },
  );
  if (error && !/duplicate|unique/i.test(error.message)) {
    throw new Error(error.message);
  }
  const { data } = await supabase
    .from("whatsapp_messages")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("wa_message_id", input.waMessageId)
    .maybeSingle();
  return data?.id ? String(data.id) : null;
}