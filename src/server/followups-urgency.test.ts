import { describe, expect, it } from "vitest";
import { mergeOpenFollowupBuckets, type FollowupTask } from "@/server/followups";

function task(partial: Partial<FollowupTask> & Pick<FollowupTask, "id">): FollowupTask {
  return {
    phone: "3001234567",
    customerName: "Ana",
    orderNumber: "",
    note: "",
    stage: "nuevo",
    status: "open",
    assignedTo: "",
    dueAt: null,
    priority: "normal",
    createdBy: "",
    resolvedBy: "",
    resolvedAt: null,
    createdAt: "2026-11-01T10:00:00.000Z",
    ...partial,
  };
}

describe("mergeOpenFollowupBuckets", () => {
  const today = "2026-11-29";

  it("prioriza vencidos viejos sobre recientes sin fecha aunque el tope sea chico", () => {
    const overdueOld = task({
      id: "old-overdue",
      dueAt: "2026-01-01",
      createdAt: "2026-01-01T10:00:00.000Z",
    });
    const recent = Array.from({ length: 5 }, (_, i) =>
      task({
        id: `recent-${i}`,
        createdAt: `2026-11-2${i}T10:00:00.000Z`,
      }),
    );
    const merged = mergeOpenFollowupBuckets([[overdueOld], [], [], recent], 3, today);
    expect(merged).toHaveLength(3);
    expect(merged[0]?.id).toBe("old-overdue");
  });

  it("deduplica el mismo id entre buckets", () => {
    const high = task({
      id: "same",
      priority: "high",
      dueAt: "2026-11-29",
      createdAt: "2026-11-20T10:00:00.000Z",
    });
    const recent = task({
      id: "same",
      priority: "high",
      dueAt: "2026-11-29",
      createdAt: "2026-11-20T10:00:00.000Z",
    });
    const merged = mergeOpenFollowupBuckets([[], [high], [high], [recent]], 10, today);
    expect(merged).toHaveLength(1);
    expect(merged[0]?.id).toBe("same");
  });
});
