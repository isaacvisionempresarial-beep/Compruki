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
  it("counts awaiting and merges server badges", () => {
    const conversations = [
      row({ id: "a", unreadCount: 2 }),
      row({ id: "b", lastDirection: "outbound", unreadCount: 0 }),
    ];
    const local = computeInboxFilterCounts(conversations, "u1", {}, null);
    expect(local.awaiting).toBe(1);
    expect(local.unread).toBe(1);
    const merged = computeInboxFilterCounts(conversations, "u1", {}, {
      mine: 0,
      unassigned: 0,
      unread: 9,
      awaiting: 5,
      urgent: 0,
      template: 0,
      bot: 0,
      crm: 0,
      overdue: 0,
      crmhigh: 0,
      crmmine: 0,
      crmtoday: 0,
    });
    expect(merged.unread).toBe(9);
    expect(merged.awaiting).toBe(5);
  });

  it("builds awaiting queue oldest first", () => {
    const queue = buildAwaitingQueue([
      row({ id: "new", lastMessageAt: "2026-01-02T00:00:00.000Z" }),
      row({ id: "old", lastMessageAt: "2026-01-01T00:00:00.000Z" }),
      row({ id: "out", lastDirection: "outbound" }),
    ]);
    expect(queue.map((item) => item.id)).toEqual(["old", "new"]);
  });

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

  it("filters visible conversations by query", () => {
    const visible = filterVisibleConversations({
      conversations: [
        row({ id: "1", contactName: "Ana López", phone: "573001112233" }),
        row({ id: "2", contactName: "Luis", phone: "573009998887" }),
      ],
      filter: "all",
      stageFilter: "all",
      actorUserId: "u1",
      query: "ana",
      panelQuery: "",
      nowTick: Date.now(),
      crmById: {},
    });
    expect(visible.map((item) => item.id)).toEqual(["1"]);
  });
});
