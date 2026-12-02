import { describe, expect, it } from "vitest"; import { buildAwaitingQueue, computeInboxFilterCounts } from "@/lib/inbox-queues"; import { SERVER_BADGES } from "@/lib/inbox-queues-counts-helpers"; import { AWAITING_ROWS, COUNT_CONVERSATIONS } from "@/lib/inbox-queues-counts-fixtures";
describe("inbox-queues", () => {
  it("counts awaiting and merges server badges", () => {
    const local = computeInboxFilterCounts(COUNT_CONVERSATIONS, "u1", {}, null);
    const merged = computeInboxFilterCounts(COUNT_CONVERSATIONS, "u1", {}, SERVER_BADGES);
    expect([local.awaiting, local.unread, merged.unread, merged.awaiting]).toEqual([1, 1, 9, 5]);
  });
  it("builds awaiting queue oldest first", () => { expect(buildAwaitingQueue(AWAITING_ROWS).map((item) => item.id)).toEqual(["old", "new"]); });
});
