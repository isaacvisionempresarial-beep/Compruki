import { mediaIdFromDetail } from "@/lib/whatsapp-media";
import type { InboxMessage } from "@/server/whatsapp-inbox-core-types";
export { mapConversation } from "@/server/whatsapp-inbox-core-map-conversation";

export function mapInboxMessage(row: Record<string, unknown>): InboxMessage {
  const deliveryDetail = String(row.delivery_detail ?? "");
  return {
    id: String(row.id), waMessageId: String(row.wa_message_id),
    direction: row.direction === "outbound" ? "outbound" : "inbound",
    body: String(row.body ?? ""), messageType: String(row.message_type ?? "text"),
    deliveryStatus: String(row.delivery_status ?? ""), deliveryDetail, mediaId: mediaIdFromDetail(deliveryDetail),
    createdBy: String(row.created_by ?? ""), createdAt: String(row.created_at),
  };
}
