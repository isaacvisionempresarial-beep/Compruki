import { describe, expect, it } from "vitest";
import { buildAwaitingQueue, computeInboxFilterCounts } from "@/lib/inbox-queues";
import { SERVER_BADGES } from "@/lib/inbox-queues-counts-helpers";
import { AWAITING_ROWS, COUNT_CONVERSATIONS } from "@/lib/inbox-queues-counts-fixtures";

describe("inbox-queues", () => {
  it("counts awaiting and merges server badges", () => {
    const local = computeInboxFilterCounts(COUNT_CONVERSATIONS, "u1", {}, null);
    expect(local.awaiting).toBe(1);
    expect(local.unread).toBe(1);
    const merged = computeInboxFilterCounts(COUNT_CONVERSATIONS, "u1", {}, SERVER_BADGES);
    expect(merged.unread).toBe(9);
    expect(merged.awaiting).toBe(5);
  });

  it("builds awaiting queue oldest first", () => {
    const queue = buildAwaitingQueue(AWAITING_ROWS);
    expect(queue.map((item) => item.id)).toEqual(["old", "new"]);
  });
});
