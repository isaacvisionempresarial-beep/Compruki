import type { NavInboxAttention, OpsSnapshot } from "@/server/ops-snapshot-types";

/** Misma prioridad que las tarjetas del home: sin leer → por responder → CRM vencidos. */
export function pickNavInboxAttention(
  ops: Pick<OpsSnapshot, "unread" | "awaitingReply" | "overdueFollowups">,
  canOpenInbox: boolean,
): NavInboxAttention {
  if (!canOpenInbox) {
    return { badge: 0, href: "/panel/whatsapp" };
  }
  if (ops.unread > 0) {
    return { badge: ops.unread, href: "/panel/inbox?f=unread" };
  }
  if (ops.awaitingReply > 0) {
    return { badge: ops.awaitingReply, href: "/panel/inbox?f=awaiting" };
  }
  if (ops.overdueFollowups > 0) {
    return { badge: ops.overdueFollowups, href: "/panel/inbox?f=overdue" };
  }
  return { badge: 0, href: "/panel/inbox" };
}
