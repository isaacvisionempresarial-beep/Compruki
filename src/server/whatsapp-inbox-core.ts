import {
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mediaIdFromDetail } from "@/lib/whatsapp-media";

export { mediaIdFromDetail } from "@/lib/whatsapp-media";

export type InboxConversation = {
  id: string;
  phone: string;
  contactName: string;
  status: "open" | "pending" | "closed";
  pipelineStage: FollowupStageId;
  lastMessageAt: string;
  lastMessagePreview: string;
  lastDirection: "inbound" | "outbound";
  unreadCount: number;
  assignedTo: string;
  /** null = bot no pide atención; handoff = espera; escalated = CRM creado / bot pausado. */
  botQueue: null | "handoff" | "escalated";
};

export type InboxMessage = {
  id: string;
  waMessageId: string;
  direction: "inbound" | "outbound";
  body: string;
  messageType: string;
  deliveryStatus: string;
  deliveryDetail: string;
  mediaId: string;
  createdBy: string;
  createdAt: string;
};

export const CUSTOMER_WINDOW_MS = 24 * 60 * 60 * 1000;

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

export const CONVERSATION_SELECT =
  "id, phone, contact_name, status, pipeline_stage, last_message_at, last_message_preview, last_direction, unread_count, assigned_to, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at";
export const CONVERSATION_SELECT_BASIC =
  "id, phone, contact_name, status, pipeline_stage, last_message_at, last_message_preview, last_direction, unread_count, assigned_to";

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

export async function probeInboxTables(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("whatsapp_conversations").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}
