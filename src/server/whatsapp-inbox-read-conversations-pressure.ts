import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
  CUSTOMER_WINDOW_MS,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;
const BOT_COL_ERROR = /bot_mode|bot_handoff|bot_escalat|human_took_over|schema cache/i;
const MISSING_TABLE = /whatsapp_conversations|schema cache|does not exist/i;

/** Hidrata la lista Inbox para un filtro de presión WA (mismos predicados que los counts). */
export async function listInboxConversationsForPressure(
  tenantId: string,
  filter: InboxPressureFilter,
  actorUserId: string,
  limit = 80,
  now = Date.now(),
): Promise<InboxConversation[]> {
  const capped = Math.min(120, Math.max(1, limit));
  const supabase = createAdminSupabase();
  const base = (cols = CONVERSATION_SELECT) =>
    supabase.from("whatsapp_conversations").select(cols).eq("tenant_id", tenantId);

  const windowClosedAt = new Date(now - CUSTOMER_WINDOW_MS).toISOString();
  const urgentBefore = new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString();

  let query = base();
  if (filter === "mine") {
    if (!actorUserId) return [];
    query = query.eq("assigned_to", actorUserId).neq("status", "closed");
  } else if (filter === "unassigned") {
    query = query.neq("status", "closed").or("assigned_to.is.null,assigned_to.eq.");
  } else if (filter === "unread") {
    query = query.gt("unread_count", 0);
  } else if (filter === "awaiting") {
    query = query.eq("last_direction", "inbound").neq("status", "closed");
  } else if (filter === "urgent") {
    query = query
      .eq("last_direction", "inbound")
      .neq("status", "closed")
      .gt("last_message_at", windowClosedAt)
      .lt("last_message_at", urgentBefore);
  } else if (filter === "template") {
    query = query
      .eq("last_direction", "inbound")
      .neq("status", "closed")
      .or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`);
  } else if (filter === "bot") {
    query = query
      .neq("status", "closed")
      .neq("bot_mode", "human")
      .or("bot_mode.eq.paused,bot_handoff_started_at.not.is.null");
  }

  // Awaiting/urgent/template/bot: más viejo primero (menos ventana / más espera).
  const ascending =
    filter === "awaiting" || filter === "urgent" || filter === "template" || filter === "bot";
  const first = await query.order("last_message_at", { ascending }).limit(capped);
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    if (filter === "bot") return [];
    let fallback = base(CONVERSATION_SELECT_BASIC);
    if (filter === "mine") {
      if (!actorUserId) return [];
      fallback = fallback.eq("assigned_to", actorUserId).neq("status", "closed");
    } else if (filter === "unassigned") {
      fallback = fallback.neq("status", "closed").or("assigned_to.is.null,assigned_to.eq.");
    } else if (filter === "unread") {
      fallback = fallback.gt("unread_count", 0);
    } else if (filter === "awaiting") {
      fallback = fallback.eq("last_direction", "inbound").neq("status", "closed");
    } else if (filter === "urgent") {
      fallback = fallback
        .eq("last_direction", "inbound")
        .neq("status", "closed")
        .gt("last_message_at", windowClosedAt)
        .lt("last_message_at", urgentBefore);
    } else if (filter === "template") {
      fallback = fallback
        .eq("last_direction", "inbound")
        .neq("status", "closed")
        .or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`);
    }
    const retry = await fallback.order("last_message_at", { ascending }).limit(capped);
    if (retry.error) {
      if (MISSING_TABLE.test(retry.error.message)) return [];
      throw new Error(retry.error.message);
    }
    return ((retry.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
  }
  if (first.error) {
    if (MISSING_TABLE.test(first.error.message) || /bot_mode|bot_handoff/i.test(first.error.message)) {
      return [];
    }
    throw new Error(first.error.message);
  }
  return ((first.data ?? []) as unknown as Record<string, unknown>[]).map(mapConversation);
}