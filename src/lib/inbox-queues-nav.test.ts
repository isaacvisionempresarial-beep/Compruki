import { describe, expect, it } from "vitest";
import { chipMatchesCrmFilter, pickAdjacentInQueue, pickNavQueue } from "@/lib/inbox-queues";
import { inboxCountRow } from "@/lib/inbox-queues-counts-helpers";
import { CRM_CHIP_FIXTURE, navQueuesFixture } from "@/lib/inbox-queues-nav-fixtures";

describe("inbox-queues", () => {
  it("matches CRM filter chips", () => {
    const chip = CRM_CHIP_FIXTURE as Parameters<typeof chipMatchesCrmFilter>[0];
    expect(chipMatchesCrmFilter(chip, "overdue", "u1")).toBe(true);
    expect(chipMatchesCrmFilter(chip, "crmmine", "u2")).toBe(false);
    expect(chipMatchesCrmFilter(undefined, "crm", "u1")).toBe(false);
  });

  it("picks nav queue and neighbors", () => {
    const awaiting = [inboxCountRow({ id: "1" }), inboxCountRow({ id: "2" }), inboxCountRow({ id: "3" })];
    const { navQueue, replyFilter } = pickNavQueue("awaiting", navQueuesFixture(awaiting));
    expect(replyFilter).toBe("awaiting");
    expect(pickAdjacentInQueue(navQueue, "2")).toEqual({
      next: awaiting[2],
      prev: awaiting[0],
    });
  });
});
