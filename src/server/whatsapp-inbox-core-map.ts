import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import { mediaIdFromDetail } from "@/lib/whatsapp-media";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core-types";

export function mapInboxMessage(row: Record<string, unknown>): InboxMessage {
  const deliveryDetail = String(row.delivery_detail ?? "");
  return {
    id: String(row.id),
    waMessageId: String(row.wa_message_id),
    direction: row.direction === "outbound" ? "outbound" : "inbound",
    body: String(row.body ?? ""),
    messageType: String(row.message_type ?? "text"),
    deliveryStatus: String(row.delivery_status ?? ""),
    deliveryDetail,
    mediaId: mediaIdFromDetail(deliveryDetail),
    createdBy: String(row.created_by ?? ""),
    createdAt: String(row.created_at),
  };
}

export function mapConversation(row: Record<string, unknown>): InboxConversation {
  const botMode = String(row.bot_mode ?? "auto");
  const human = Boolean(row.human_took_over_at) || botMode === "human";
  let botQueue: InboxConversation["botQueue"] = null;
  if (!human && row.status !== "closed") {
    if (row.bot_escalated_at || botMode === "paused") botQueue = "escalated";
    else if (row.bot_handoff_started_at) botQueue = "handoff";
  }
  return {
    id: String(row.id),
    phone: String(row.phone ?? ""),
    contactName: String(row.contact_name ?? ""),
    status: row.status === "closed" || row.status === "pending" ? row.status : "open",
    pipelineStage: normalizeFollowupStage(typeof row.pipeline_stage === "string" ? row.pipeline_stage : "nuevo"),
    lastMessageAt: String(row.last_message_at ?? ""),
    lastMessagePreview: String(row.last_message_preview ?? ""),
    lastDirection: row.last_direction === "outbound" ? "outbound" : "inbound",
    unreadCount: Number(row.unread_count ?? 0),
    assignedTo: String(row.assigned_to ?? ""),
    botQueue,
  };
}
