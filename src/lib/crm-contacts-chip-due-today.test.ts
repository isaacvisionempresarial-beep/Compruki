import { describe, expect, it } from "vitest";
import { openFollowupChipForPhone } from "@/lib/crm-contacts";
import { DUE_TODAY_TASK } from "@/lib/crm-contacts-chip-due-today-fixture";

describe("openFollowupChipForPhone", () => {
  it("marca dueToday y orderNumber", () => {
    const chip = openFollowupChipForPhone([DUE_TODAY_TASK], "3001234567", "2026-11-28");
    expect(chip).toMatchObject({ id: "f-hoy", dueToday: true, dueLabel: "hoy", orderNumber: "P-9001", overdue: false });
  });
});
