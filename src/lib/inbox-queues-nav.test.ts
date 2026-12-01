import { describe, expect, it } from "vitest";
import {
  buildAwaitingQueue,
  chipMatchesCrmFilter,
  computeInboxFilterCounts,
  filterVisibleConversations,
  pickAdjacentInQueue,
  pickNavQueue,
} from "@/lib/inbox-queues";
import type { InboxConversation } from "@/server/whatsapp-inbox";

function row(partial: Partial<InboxConversation> & Pick<InboxConversation, "id">): InboxConversation {
  return {
    phone: "573001112233",
    contactName: "Ana",
    status: "open",
    assignedTo: null,
    unreadCount: 0,
    lastMessageAt: "2026-01-01T12:00:00.000Z",
    lastMessagePreview: "hola",
    lastDirection: "inbound",
    pipelineStage: "nuevo",
    botQueue: false,
    ...partial,
  } as InboxConversation;
}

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
    const awaiting = [row({ id: "1" }), row({ id: "2" }), row({ id: "3" })];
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
