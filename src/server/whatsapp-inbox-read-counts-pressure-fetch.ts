import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";
import { countInboxUnread } from "@/server/whatsapp-inbox-read-counts-simple";
import { inboxOpenCountQuery } from "@/server/whatsapp-inbox-read-counts-pressure-open";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

export async function queryInboxOpsPressureRows(
  tenantId: string,
  actorUserId: string,
  now: number,
) {
  const openCount = inboxOpenCountQuery(tenantId);
  const awaitingCount = () => openCount().eq("last_direction", "inbound");
  const windowClosedAt = new Date(now - CUSTOMER_WINDOW_MS).toISOString();
  const urgentBefore = new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString();

  return Promise.all([
    countInboxUnread(tenantId),
    openCount(),
    openCount().or("assigned_to.is.null,assigned_to.eq."),
    actorUserId
      ? openCount().eq("assigned_to", actorUserId)
      : Promise.resolve({ count: 0, error: null as null }),
    awaitingCount(),
    awaitingCount().gt("last_message_at", windowClosedAt).lt("last_message_at", urgentBefore),
    awaitingCount().or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`),
    openCount()
      .neq("bot_mode", "human")
      .or("bot_mode.eq.paused,bot_handoff_started_at.not.is.null"),
  ]);
}
