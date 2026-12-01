import { describe, expect, it } from "vitest";
import {
  buildAwaitingQueue,
  computeInboxFilterCounts,
} from "@/lib/inbox-queues";
import { inboxCountRow, SERVER_BADGES } from "@/lib/inbox-queues-counts-helpers";

describe("inbox-queues", () => {
  it("counts awaiting and merges server badges", () => {
    const conversations = [
      inboxCountRow({ id: "a", unreadCount: 2 }),
      inboxCountRow({ id: "b", lastDirection: "outbound", unreadCount: 0 }),
    ];
    const local = computeInboxFilterCounts(conversations, "u1", {}, null);
    expect(local.awaiting).toBe(1);
    expect(local.unread).toBe(1);
    const merged = computeInboxFilterCounts(conversations, "u1", {}, SERVER_BADGES);
    expect(merged.unread).toBe(9);
    expect(merged.awaiting).toBe(5);
  });

  it("builds awaiting queue oldest first", () => {
    const queue = buildAwaitingQueue([
      inboxCountRow({ id: "new", lastMessageAt: "2026-01-02T00:00:00.000Z" }),
      inboxCountRow({ id: "old", lastMessageAt: "2026-01-01T00:00:00.000Z" }),
      inboxCountRow({ id: "out", lastDirection: "outbound" }),
    ]);
    expect(queue.map((item) => item.id)).toEqual(["old", "new"]);
  });
});
