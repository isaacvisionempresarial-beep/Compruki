import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import type { InboxConversation } from "@/server/whatsapp-inbox-core-types";
import { inboxBotQueue } from "@/server/whatsapp-inbox-core-map-queue";

export function mapConversation(row: Record<string, unknown>): InboxConversation {
  return {
    id: String(row.id), phone: String(row.phone ?? ""), contactName: String(row.contact_name ?? ""),
    status: row.status === "closed" || row.status === "pending" ? row.status : "open",
    pipelineStage: normalizeFollowupStage(typeof row.pipeline_stage === "string" ? row.pipeline_stage : "nuevo"),
    lastMessageAt: String(row.last_message_at ?? ""), lastMessagePreview: String(row.last_message_preview ?? ""),
    lastDirection: row.last_direction === "outbound" ? "outbound" : "inbound", unreadCount: Number(row.unread_count ?? 0),
    assignedTo: String(row.assigned_to ?? ""), botQueue: inboxBotQueue(row),
  };
}
