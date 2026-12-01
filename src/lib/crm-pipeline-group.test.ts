import { describe, expect, it } from "vitest";
import { groupFollowupsByStage } from "@/lib/crm-pipeline";

describe("groupFollowupsByStage", () => {
  it("agrupa por columna", () => {
    const grouped = groupFollowupsByStage([
      { id: "1", stage: "nuevo" as const }, { id: "2", stage: "espera" as const }, { id: "3", stage: "nuevo" as const },
    ]);
    expect(grouped.nuevo).toHaveLength(2);
    expect(grouped.contactar).toHaveLength(0);
    expect(grouped.espera).toHaveLength(1);
  });
});
