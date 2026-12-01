import type { FollowupStageId } from "@/lib/crm-pipeline";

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

export const CONVERSATION_SELECT =
  "id, phone, contact_name, status, pipeline_stage, last_message_at, last_message_preview, last_direction, unread_count, assigned_to, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at";
export const CONVERSATION_SELECT_BASIC =
  "id, phone, contact_name, status, pipeline_stage, last_message_at, last_message_preview, last_direction, unread_count, assigned_to";
