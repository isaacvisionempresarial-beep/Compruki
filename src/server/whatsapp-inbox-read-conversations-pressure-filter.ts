import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

export function pressureWindowBounds(now: number) {
  return {
    windowClosedAt: new Date(now - CUSTOMER_WINDOW_MS).toISOString(),
    urgentBefore: new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString(),
  };
}

export function pressureAscending(filter: InboxPressureFilter) {
  return filter === "awaiting" || filter === "urgent" || filter === "template" || filter === "bot";
}

/** Aplica predicados de presión. Devuelve `null` si el filtro no aplica (p. ej. mine sin actor). */
export function applyPressurePredicates<T extends {
  eq: (col: string, val: unknown) => T;
  neq: (col: string, val: unknown) => T;
  gt: (col: string, val: unknown) => T;
  lt: (col: string, val: unknown) => T;
  or: (expr: string) => T;
}>(
  query: T,
  filter: InboxPressureFilter,
  actorUserId: string,
  windowClosedAt: string,
  urgentBefore: string,
  opts?: { includeBotCols?: boolean },
): T | null {
  const includeBotCols = opts?.includeBotCols !== false;
  if (filter === "mine") {
    if (!actorUserId) return null;
    return query.eq("assigned_to", actorUserId).neq("status", "closed");
  }
  if (filter === "unassigned") {
    return query.neq("status", "closed").or("assigned_to.is.null,assigned_to.eq.");
  }
  if (filter === "unread") {
    return query.gt("unread_count", 0);
  }
  if (filter === "awaiting") {
    return query.eq("last_direction", "inbound").neq("status", "closed");
  }
  if (filter === "urgent") {
    return query
      .eq("last_direction", "inbound")
      .neq("status", "closed")
      .gt("last_message_at", windowClosedAt)
      .lt("last_message_at", urgentBefore);
  }
  if (filter === "template") {
    return query
      .eq("last_direction", "inbound")
      .neq("status", "closed")
      .or(`last_message_at.is.null,last_message_at.lte."${windowClosedAt}"`);
  }
  if (filter === "bot") {
    if (!includeBotCols) return null;
    return query
      .neq("status", "closed")
      .neq("bot_mode", "human")
      .or("bot_mode.eq.paused,bot_handoff_started_at.not.is.null");
  }
  return query;
}
