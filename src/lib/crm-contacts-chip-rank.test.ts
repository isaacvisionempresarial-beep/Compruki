import { describe, expect, it } from "vitest";
import { openFollowupChipForPhone } from "@/lib/crm-contacts";
import { CHIP_RANK_FOLLOWUPS } from "@/lib/crm-contacts-chip-rank-fixtures";

describe("openFollowupChipForPhone", () => {
  it("prioriza vencido y alta, y cuenta abiertos del celular", () => {
    const chip = openFollowupChipForPhone(
      [...CHIP_RANK_FOLLOWUPS],
      "573001234567",
      "2026-11-28",
    );
    expect(chip).toMatchObject({
      id: "f2",
      stage: "postventa",
      stageLabel: "Postventa",
      dueAt: "2026-11-01",
      dueLabel: "vencido",
      priority: "high",
      assignedTo: "",
      orderNumber: "",
      overdue: true,
      dueToday: false,
      high: true,
      openCount: 2,
    });
    expect(chip?.note).toContain("Cliente molesto");
    expect(chip?.note.length).toBeGreaterThan(40);
  });
});
