import { describe, expect, it } from "vitest";
import { filterVisibleConversations } from "@/lib/inbox-queues";
import { inboxCountRow as row } from "@/lib/inbox-queues-counts-helpers";

describe("inbox-queues", () => {
  it("filters visible conversations by query", () => {
    const visible = filterVisibleConversations({
      conversations: [
        row({ id: "1", contactName: "Ana López", phone: "573001112233" }),
        row({ id: "2", contactName: "Luis", phone: "573009998887" }),
      ],
      filter: "all", stageFilter: "all", actorUserId: "u1", query: "ana", panelQuery: "", nowTick: Date.now(), crmById: {},
    });
    expect(visible.map((item) => item.id)).toEqual(["1"]);
  });
});
