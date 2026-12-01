import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";
import { runInboxPressureConversationQuery } from "@/server/whatsapp-inbox-read-conversations-pressure-query";

/** Hidrata la lista Inbox para un filtro de presión WA (mismos predicados que los counts). */
export async function listInboxConversationsForPressure(
  tenantId: string,
  filter: InboxPressureFilter,
  actorUserId: string,
  limit = 80,
  now = Date.now(),
): Promise<InboxConversation[]> {
  const capped = Math.min(120, Math.max(1, limit));
  return runInboxPressureConversationQuery(tenantId, filter, actorUserId, capped, now);
}
