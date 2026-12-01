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
