import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  CONVERSATION_SELECT,
  type InboxConversation,
} from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";
import {
  applyPressurePredicates,
  pressureAscending,
  pressureWindowBounds,
} from "@/server/whatsapp-inbox-read-conversations-pressure-filter";
import { runInboxPressureConversationQueryResult } from "@/server/whatsapp-inbox-read-conversations-pressure-query-result";

export async function runInboxPressureConversationQuery(
  tenantId: string,
  filter: InboxPressureFilter,
  actorUserId: string,
  capped: number,
  now: number,
): Promise<InboxConversation[]> {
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
  return runInboxPressureConversationQueryResult({
    base,
    filter,
    actorUserId,
    windowClosedAt,
    urgentBefore,
    ascending,
    capped,
    first,
  });
}
