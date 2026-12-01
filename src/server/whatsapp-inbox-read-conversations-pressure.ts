import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  CONVERSATION_SELECT,
  CONVERSATION_SELECT_BASIC,
  mapConversation,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";
import {
  applyPressurePredicates,
  pressureAscending,
  pressureWindowBounds,
} from "@/server/whatsapp-inbox-read-conversations-pressure-filter";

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

  const { windowClosedAt, urgentBefore } = pressureWindowBounds(now);
  const ascending = pressureAscending(filter);

  let query = base();
  const filtered = applyPressurePredicates(query, filter, actorUserId, windowClosedAt, urgentBefore);
  if (!filtered) return [];
  query = filtered;

  const first = await query.order("last_message_at", { ascending }).limit(capped);
  if (first.error && BOT_COL_ERROR.test(first.error.message)) {
    if (filter === "bot") return [];
    let fallback = base(CONVERSATION_SELECT_BASIC);
    const retryFiltered = applyPressurePredicates(
      fallback,
      filter,
      actorUserId,
      windowClosedAt,
      urgentBefore,
      { includeBotCols: false },
    );
    if (!retryFiltered) return [];
    fallback = retryFiltered;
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
