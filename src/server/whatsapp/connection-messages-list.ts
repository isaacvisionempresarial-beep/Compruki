import { createAdminSupabase } from "@/lib/supabase/admin";
import type { RecentWaMessage } from "@/server/whatsapp/connection-messages-types";

export async function listRecentWhatsAppMessages(tenantId: string, limit = 20): Promise<RecentWaMessage[]> {
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_messages")
      .select(
        "id, wa_message_id, direction, phone, contact_name, body, message_type, delivery_status, created_by, created_at",
      )
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data.map((row) => ({
      id: String(row.id),
      waMessageId: String(row.wa_message_id),
      direction: row.direction === "outbound" ? "outbound" : "inbound",
      phone: String(row.phone),
      contactName: String(row.contact_name ?? ""),
      body: String(row.body ?? ""),
      messageType: String(row.message_type ?? "text"),
      deliveryStatus: String(row.delivery_status ?? ""),
      createdBy: String(row.created_by ?? ""),
      createdAt: String(row.created_at),
    }));
  } catch {
    return [];
  }
}