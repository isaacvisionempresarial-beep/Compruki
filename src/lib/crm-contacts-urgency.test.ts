import { describe, expect, it } from "vitest";
import { compareOpenFollowupsByUrgency } from "@/lib/crm-contacts";

describe("compareOpenFollowupsByUrgency", () => {
  it("prioriza vencido, luego hoy, luego alta", () => {
    const today = "2026-11-29";
    const row = (
      partial: Partial<{ dueAt: string | null; priority: string; createdAt: string }>,
    ) => ({
      dueAt: partial.dueAt ?? null,
      priority: partial.priority ?? "normal",
      createdAt: partial.createdAt ?? "2026-11-01T00:00:00.000Z",
    });
    const overdue = row({ dueAt: "2026-11-01", priority: "normal" });
    const dueToday = row({ dueAt: today, priority: "normal" });
    const high = row({ dueAt: "2026-12-10", priority: "high" });
    const later = row({ dueAt: "2026-12-20", priority: "normal" });
    const ranked = [later, high, dueToday, overdue].sort((a, b) =>
      compareOpenFollowupsByUrgency(a, b, today),
    );
    expect(ranked.map((item) => item.dueAt)).toEqual([
      "2026-11-01",
      today,
      "2026-12-10",
      "2026-12-20",
    ]);
  });
});
