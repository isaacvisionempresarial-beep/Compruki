import { describe, expect, it } from "vitest";
import { chipMatchesCrmFilter, pickAdjacentInQueue, pickNavQueue } from "@/lib/inbox-queues";
import { inboxCountRow } from "@/lib/inbox-queues-counts-helpers";
import { CRM_CHIP_FIXTURE, navQueuesFixture } from "@/lib/inbox-queues-nav-fixtures";
describe("inbox-queues", () => {
  it("matches CRM filter chips", () => {
    const chip = CRM_CHIP_FIXTURE as Parameters<typeof chipMatchesCrmFilter>[0];
    expect([chipMatchesCrmFilter(chip, "overdue", "u1"), chipMatchesCrmFilter(chip, "crmmine", "u2"), chipMatchesCrmFilter(undefined, "crm", "u1")]).toEqual([true, false, false]);
  });
  it("picks nav queue and neighbors", () => {
    const awaiting = ["1", "2", "3"].map((id) => inboxCountRow({ id })), { navQueue, replyFilter } = pickNavQueue("awaiting", navQueuesFixture(awaiting));
    expect([replyFilter, pickAdjacentInQueue(navQueue, "2")]).toEqual(["awaiting", { next: awaiting[2], prev: awaiting[0] }]);
  });
});
