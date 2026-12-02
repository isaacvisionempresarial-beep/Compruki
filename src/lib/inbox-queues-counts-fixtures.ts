import { inboxCountRow } from "@/lib/inbox-queues-counts-helpers";

export const COUNT_CONVERSATIONS = [
  inboxCountRow({ id: "a", unreadCount: 2 }),
  inboxCountRow({ id: "b", lastDirection: "outbound", unreadCount: 0 }),
];

export const AWAITING_ROWS = [
  inboxCountRow({ id: "new", lastMessageAt: "2026-01-02T00:00:00.000Z" }),
  inboxCountRow({ id: "old", lastMessageAt: "2026-01-01T00:00:00.000Z" }),
  inboxCountRow({ id: "out", lastDirection: "outbound" }), ];
