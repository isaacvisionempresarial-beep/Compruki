import { describe, expect, it } from "vitest";
import {
  chipMatchesCrmFilter,
  pickAdjacentInQueue,
  pickNavQueue,
} from "@/lib/inbox-queues";
import { inboxCountRow } from "@/lib/inbox-queues-counts-helpers";
import type { InboxConversation } from "@/server/whatsapp-inbox";

describe("inbox-queues", () => {
  it("matches CRM filter chips", () => {
    const chip = {
      id: "f1",
      overdue: true,
      high: false,
      dueToday: false,
      assignedTo: "u1",
    } as Parameters<typeof chipMatchesCrmFilter>[0];
    expect(chipMatchesCrmFilter(chip, "overdue", "u1")).toBe(true);
    expect(chipMatchesCrmFilter(chip, "crmmine", "u2")).toBe(false);
    expect(chipMatchesCrmFilter(undefined, "crm", "u1")).toBe(false);
  });

  it("picks nav queue and neighbors", () => {
    const awaiting = [inboxCountRow({ id: "1" }), inboxCountRow({ id: "2" }), inboxCountRow({ id: "3" })];
    const empty: InboxConversation[] = [];
    const { navQueue, replyFilter } = pickNavQueue("awaiting", {
      awaitingQueue: awaiting,
      urgentQueue: empty,
      templateQueue: empty,
      crmQueue: empty,
      overdueQueue: empty,
      crmHighQueue: empty,
      crmMineQueue: empty,
      crmTodayQueue: empty,
    });
    expect(replyFilter).toBe("awaiting");
    expect(pickAdjacentInQueue(navQueue, "2")).toEqual({
      next: awaiting[2],
      prev: awaiting[0],
    });
  });
});
